import { connection } from "../db/db.js";
import util from "util";

const query = util.promisify(connection.query).bind(connection);

export async function leaveLobbyHandler(req, res) {

  const userId = req.user.id;
  const lobbyId = req.body?.lobbyId;

  if (!userId) {
    return res.status(400).json({ message: "Authenticated user ID is required." });
  }

  if (!lobbyId) {
    return res.status(400).json({ message: "Lobby ID is required." });
  }

  // leave lobby by removing the user from the lobby_user table

  let deleteQuery = `
    DELETE FROM lobby_user
    WHERE user_id = ? AND lobby_id = ?;
  `;
  let deleteParams = [userId, lobbyId];

  try {
    await query(deleteQuery, deleteParams);
  } catch (err) {
    return res.status(500).json({ message: "Cannot remove user from lobby", error: err });
  }
  
  // inform other users in the lobby
  
  if (req.app && req.app.locals && req.app.locals.wss) {
    const wss = req.app.locals.wss;
    const payload = {
      topic: "userDisconnected",
      data: {
        userId: userId,
        lobbyId: lobbyId,
      },
    };
    
    // send the payload to all connected clients in the lobby
    wss.clients.forEach((client) => {
      if (client.readyState === client.OPEN) {
        client.send(JSON.stringify(payload));
      }
    });
  } else {
    console.error("WebSocket server not found in app locals.");
    return res.status(500).json({ message: "WebSocket server not available." });
  }
  
  return res.status(200).json({ message: "User removed from lobby" });
}
