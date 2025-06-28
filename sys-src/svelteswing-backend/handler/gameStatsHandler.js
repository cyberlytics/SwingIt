
import { connection } from "../db/db.js";
import util from "util";

export async function gameStatsHandler(req, res) {
  
  const userId = req.user?.id;

  if (!userId) {
    return res.status(400).json({ message: "Authenticated user ID is required." });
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

  // get the current game state for the whole lobby
  let currentQuery = `
    SELECT user_id, username, track_id, stroke_count, finished
    FROM game
    LEFT JOIN user on user.id = game.user_id
    WHERE lobby_id = ?
  `;
  let currentParams = [lobbyId];
  const currentResult = await query(currentQuery, currentParams);

  if (!currentResult || currentResult.length === 0) {
    return res.status(404).json({ message: "No game data found for this lobby." });
  }

  // broadcast the current game state to all clients in the lobby
  if (req.app && req.app.locals && req.app.locals.wss) {
    const wss = req.app.locals.wss;
    
    const payload = {
      topic: `gameStats-${lobbyId}`,
      data: currentResult.map(item => ({
        userId: item.user_id,
        username: item.username,
        trackId: item.track_id,
        strokeCount: item.stroke_count,
        finished: item.finished
      }))
    };

    wss.clients.forEach(client => {
      if (client.readyState === client.OPEN) {
        client.send(JSON.stringify(payload));
      }
    });
  }

  return res.status(200).json({ message: "Stats sent successfully." });
}
