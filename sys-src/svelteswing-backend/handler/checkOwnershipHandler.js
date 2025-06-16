import { connection } from "../db/db.js";
export function checkOwnership(req, res, next) {
  const { lobbyId } = req.body || {};

  if (!req.body || !req.body.lobbyId) {
    return res.status(400).json({ message: "Lobby ID is required" });
  }

  if (!req.user || !req.user.id) {
    return res.status(400).json({ message: "User ID is required" });
  }

  // base query
  let query = "SELECT owner FROM lobby";
  let params = [lobbyId];

  // only if filter is provided filter the results
  if (lobbyId !== null) {
    query += " WHERE id LIKE ?";
    params.push(`%${lobbyId}%`);
  }

  try{
  connection.query(query, params, (err, results) => {

    if (results.length == 0) {
        return res.status(500).json({ message: "Lobby not found", error: err });
    }

    if (results[0].owner == req.user.id) {
        return next()
        
    }

    return res.status(401).json({ message: "You are not the owner", error: err });
  });
  } catch(e) {
    console.log(e)
  }
  
}