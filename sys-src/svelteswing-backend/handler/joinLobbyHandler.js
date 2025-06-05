import { connection } from "../db/db.js";

export function joinLobbyHandler(req, res) {

  const userId = req.user.id;
  const lobbyId = req.body?.lobbyId;

  if (!userId) {
    return res.status(400).json({ error: "Authenticated user ID is required." });
  }

  if (!lobbyId) {
    return res.status(400).json({ error: "Lobby ID is required." });
  }

  let query = `
    INSERT INTO lobby_user (user_id, lobby_id)
    VALUES (?, ?)
  `;
  let params = [userId, lobbyId]; 

  connection.query(query, params, (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Cannot add user to lobby", error: err });
    }

    return res.status(200);
  });
}