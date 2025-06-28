
import { connection } from "../db/db.js";
import util from "util";

const query = util.promisify(connection.query).bind(connection);

export async function setGameOptions(req, res) {
  
  const userId = req.user?.id;
  const lobbyId = req.body?.lobbyId;
  const trackCount = req.body?.trackCount;

  if (!userId) {
    return res.status(400).json({ message: "Authenticated user ID is required." });
  }

  if (!lobbyId) {
    return res.status(400).json({ message: "Lobby ID is required." });
  }

  if (!trackCount) {
    return res.status(400).json({ error: "Lobby Count is required." });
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
  let insertOptionsQuery = `
  UPDATE lobby
  SET track_count = ?
  WHERE id = ?
  `;
  let insertParams = [trackCount, lobbyId];
  
  try {
    await query(insertOptionsQuery, insertParams);
  } catch (error) {
    return res.status(500).json({ error: error });
  }

  return res.status(200).json({ message: "Options saved" });
}


export async function getGameOptions(req, res) {
  
  const userId = req.user?.id;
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

  // load options
  let queryOptions = `
  SELECT * 
  FROM lobby
  WHERE id=?
  `;
  let params = [lobbyId];
  
  try{
    await query(queryOptions, params, (err, results) => {

    if (results.length == 0) {
        return res.status(500).json({ message: "Lobby not found", error: err });
    }

    return res.status(200).json(results[0])
  });
  } catch(e) {
    console.log(e)
  }
}
