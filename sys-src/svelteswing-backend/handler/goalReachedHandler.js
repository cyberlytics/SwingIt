
import { connection } from "../db/db.js";
import util from "util";

export async function goalReachedHandler(req, res) {
  
  const userId = req.user.id;
  const trackId = req.body?.trackId;
  const strokeCount = req.body?.strokeCount;

  if (!userId) {
    return res.status(400).json({ error: "Authenticated user ID is required." });
  }

  if (trackId === undefined) {
    return res.status(400).json({ error: "Track id is required." });
  }

  if (strokeCount === undefined || strokeCount === undefined) {
    return res.status(400).json({ error: "Stroke count is required." });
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

  // insert or update the stroke count and mark the goal as reached
  let insertQuery = `
    INSERT INTO game (user_id, lobby_id, track_id, stroke_count, finished)
    VALUES (?, ?, ?, ?, 1)
    ON DUPLICATE KEY UPDATE
      #stroke_count = VALUES(stroke_count),
      finished = 1
  `;
  let insertParams = [userId, lobbyId, trackId, strokeCount];
  await query(insertQuery, insertParams);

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
    return res.status(404).json({ error: "No game data found for this lobby." });
  }

  // broadcast the current game state to all clients in the lobby
  if (req.app && req.app.locals && req.app.locals.wss) {
    const wss = req.app.locals.wss;
    
    const payload = {
      topic: `gameStats-${lobbyId}`,
      data: {
        allData: currentResult
      }
    };

    wss.clients.forEach(client => {
      if (client.readyState === client.OPEN) {
        client.send(JSON.stringify(payload));
      }
    });
  }

  return res.status(200).json({ message: "Stats sent successfully." });
}