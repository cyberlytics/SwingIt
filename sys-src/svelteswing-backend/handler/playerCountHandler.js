import { connection } from "../db/db.js";

export function playerCountHandler(req, res) {

  let query = `
    SELECT lobby_id, COUNT(user_id) AS player_count
    FROM lobby_user
    GROUP BY lobby_id
  `;
  let params = []; 

  connection.query(query, params, (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Cannot count players per lobby", error: err });
    }

    return res.status(200).json({ results });
  });
}