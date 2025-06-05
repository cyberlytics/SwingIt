import { connection } from "../db/db.js";
import util from "util";

const query = util.promisify(connection.query).bind(connection);

export async function joinLobbyHandler(req, res) {

  const userId = req.user.id;
  const lobbyId = req.body?.lobbyId;

  if (!userId) {
    return res.status(400).json({ error: "Authenticated user ID is required." });
  }

  if (!lobbyId) {
    return res.status(400).json({ error: "Lobby ID is required." });
  }

  // to prevent SQL errors on duplicate entries

  let checkQuery = `
    SELECT COUNT(*) as count
    FROM lobby_user
    WHERE user_id = ? AND lobby_id = ?
  `;
  let checkParams = [userId, lobbyId];
  const checkResults = await query(checkQuery, checkParams);

  if (checkResults[0].count > 0) {
    return res.status(200).json({ message: "User already in lobby" });
  }
  
  let insertQuery = `
    	INSERT INTO lobby_user (user_id, lobby_id)
      VALUES (?, ?)
  `; 
  let insertParams = [userId, lobbyId]; 
  
  try {
    await query(insertQuery, insertParams);
    return res.status(200).json({ message: "User added to lobby" });
  } catch (err) {
    return res.status(500).json({ message: "Cannot add user to lobby", error: err });
  }
}