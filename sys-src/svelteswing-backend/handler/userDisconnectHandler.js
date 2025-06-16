import { connection } from "../db/db.js";
import util from "util";

const query = util.promisify(connection.query).bind(connection);

export async function userDisconnectHandler(req, wss) {

  const userId = req.user.id;
  
  // get lobby of the user
  let findQuery = `
    SELECT lobby_id
    FROM lobby_user
    WHERE user_id = ?
  `;
  let findParams = [userId];

  const findResults = await query(findQuery, findParams);

  const lobbyId = findResults[0]?.lobby_id;


  // leave lobby by removing the user from the lobby_user table
  let deleteQuery = `
    DELETE FROM lobby_user
    WHERE user_id = ? AND lobby_id = ?;
  `;
  let deleteParams = [userId, lobbyId];

  await query(deleteQuery, deleteParams);

  // inform other users in the lobby
  
  const payload = {
    topic: "userDisconnected",
    data: {
      userId: userId,
      lobbyId: lobbyId
    }
  };

  // send the payload to all connected clients in the lobby
    wss.clients.forEach(client => {
      if (client.readyState === client.OPEN) {
        client.send(JSON.stringify(payload));
      }
    });
}