
import { connection } from "../db/db.js";
import util from "util";
import { gameStatsHandler } from "./gameStatsHandler.js";

export async function goalReachedHandler(req, res) {
  
  const userId = req.user?.id;
  const trackId = req.body?.trackId;
  const strokeCount = req.body?.strokeCount;

  if (!userId) {
    return res.status(400).json({ message: "Authenticated user ID is required." });
  }

  if (trackId === undefined) {
    return res.status(400).json({ message: "Track id is required." });
  }

  if (strokeCount === undefined || strokeCount === undefined) {
    return res.status(400).json({ message: "Stroke count is required." });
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

  // Call the gameStatsHandler to update the game state, but don't send a response to the client
  gameStatsHandler(req, { 
    status: () => ({ json: () => {} }), 
    json: () => {} 
  });

  return res.status(200).json({ message: "Stats sent successfully." });
}
