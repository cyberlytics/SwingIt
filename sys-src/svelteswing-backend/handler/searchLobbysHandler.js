import mysql from "mysql2";

import { connection } from "../db/db.js";

export function searchLobbysHandler(req, res) {
  connection.query("SELECT * FROM lobbys", (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Cannot find any lobby", error: err });
    }

    const matchedUser = results.find(row => row.password === hashedPassword);

    if(matchedUser){
        return res.send(200).json({ results });
    }
    else{
        return res.send(404);
    }
  });
}