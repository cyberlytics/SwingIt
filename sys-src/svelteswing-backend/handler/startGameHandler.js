
import { connection } from "../db/db.js";
import util from "util";

const query = util.promisify(connection.query).bind(connection);

export async function startGameHandler(req, res) {
  
  const userId = req.user.id;
  const lobbyId = req.body?.lobbyId;

  if (!userId) {
    return res.status(400).json({ message: "Authenticated user ID is required." });
  }

  if (!lobbyId) {
    return res.status(400).json({ message: "Lobby ID is required." });
  }

  // first check if the user is part of the lobby
  let checkQuery = `
    SELECT COUNT(*) as count
    FROM lobby_user
    WHERE user_id = ? AND lobby_id = ?
  `;
  let checkParams = [userId, lobbyId];

  const checkResults = await query(checkQuery, checkParams);

  if (checkResults[0].count === 0) {
    return res.status(403).json({ message: "User is not part of the lobby." });
  }

  // reset the game state for the users in the lobby
  let resetQuery = `
    DELETE
    FROM game
    WHERE lobby_id = ?
  `;
  let resetParams = [lobbyId];

  const resetResults = await query(resetQuery, resetParams);

  // broadcast this message to connected WebSocket clients here
  if (req.app && req.app.locals && req.app.locals.wss) {
    const wss = req.app.locals.wss;

    const payload = {
      topic: `start_${lobbyId}`,
      data: null
    };

    wss.clients.forEach(client => {
      if (client.readyState === client.OPEN) {
        client.send(JSON.stringify(payload));
      }
    });
  }

  return res.status(200).json({ message: "Message sent successfully." });
}
