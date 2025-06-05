import { connection } from "../db/db.js";
import util from "util";

const query = util.promisify(connection.query).bind(connection);

export async function chatHistoryHandler(req, res) {
  
  const userId = req.user.id;
  const lobbyId = req.body?.lobbyId;
  console.log("chatHistoryHandler called with userId:", userId, "and lobbyId:", lobbyId);

  if (!userId) {
    return res.status(400).json({ error: "Authenticated user ID is required." });
  }

  if (!lobbyId) {
    return res.status(400).json({ error: "Lobby ID is required." });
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
    return res.status(403).json({ error: "User is not part of the lobby." });
  }

  // fetch the chat history with usernames
  let fetchQuery = `
    SELECT c.message AS message, c.created_at AS timestamp, u.username AS username
    FROM chat c
    JOIN user u ON c.user_id = u.id
    WHERE c.lobby_id = ?
    ORDER BY c.created_at ASC
  `;
  let fetchParams = [lobbyId]; 

  const fetchResults = await query(fetchQuery, fetchParams);

  return res.status(200).json(fetchResults);
}