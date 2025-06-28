import { connection } from "../db/db.js";
import util from "util";

const query = util.promisify(connection.query).bind(connection);

export async function chatSendMessageHandler(req, res) {
  
  const userId = req.user.id;
  const lobbyId = req.body?.lobbyId;
  const message = req.body?.message;

  if (!userId) {
    return res.status(400).json({ message: "Authenticated user ID is required." });
  }

  if (!lobbyId) {
    return res.status(400).json({ message: "Lobby ID is required." });
  }

  if (!message || typeof message !== 'string' || message.trim() === '') {
    return res.status(400).json({ message: "Message content is required and must be a non-empty string." });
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

  // insert the new chat message
  let insertQuery = `
    INSERT INTO chat (lobby_id, user_id, message)
    VALUES (?, ?, ?)
  `;
  let insertParams = [lobbyId, userId, message];
  
  try {
    await query(insertQuery, insertParams);
  } catch (error) {
    return res.status(500).json({ message: "Failed to send message." });
  }

  // broadcast this message to connected WebSocket clients here
  if (req.app && req.app.locals && req.app.locals.wss) {
    const wss = req.app.locals.wss;

    // get the inserted message with its ID
    const lastMessageQuery = `
      SELECT c.id AS id, c.message AS message, c.created_at AS timestamp, u.username AS username
      FROM chat c
      JOIN user u ON c.user_id = u.id
      WHERE lobby_id = ? AND user_id = ? AND message = ?
      ORDER BY c.created_at DESC LIMIT 1
    `;
    const lastMessageParams = [lobbyId, userId, message];
    const lastMessageResults = await query(lastMessageQuery, lastMessageParams);
  
    const payload = {
      topic: "chatMessage",
      data: lastMessageResults[0]
    };

    wss.clients.forEach(client => {
      if (client.readyState === client.OPEN) {
        client.send(JSON.stringify(payload));
      }
    });
  }

  return res.status(200).json({ message: "Message sent successfully." });
}
