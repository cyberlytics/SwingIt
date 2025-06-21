
import { connection } from "../db/db.js";
import util from "util";

export async function ballMovedHandler(req, res) {
  
  const userId = req.user.id;
  const velocityX = req.body?.velocityX;
  const velocityY = req.body?.velocityY;

  if (!userId) {
    return res.status(400).json({ error: "Authenticated user ID is required." });
  }
  
  if (velocityX === undefined || velocityY === undefined) {
    return res.status(400).json({ error: "Velocity data is required." });
  }

  // get lobby of the user
  const query = util.promisify(connection.query).bind(connection);

  let findQuery = `
    SELECT lobby_id
    FROM lobby_user
    WHERE user_id = ?
  `;
  let findParams = [userId];

  const findResults = await query(findQuery, findParams);

  const lobbyId = findResults[0]?.lobby_id;

  // broadcast this message to connected WebSocket clients here
  if (req.app && req.app.locals && req.app.locals.wss) {
    const wss = req.app.locals.wss;
    
    const payload = {
      topic: `ballMoved-${lobbyId}-${userId}`,
      data: {
        userId: userId,
        lobbyId: lobbyId,
        velocityX: velocityX,
        velocityY: velocityY
      }
    };

    wss.clients.forEach(client => {
      if (client.readyState === client.OPEN) {
        client.send(JSON.stringify(payload));
      }
    });
  }

  return res.status(200).json({ message: "Message sent successfully." });
}