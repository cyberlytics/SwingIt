import mysql from "mysql2";

import { connection } from "../db/db.js";

export function searchLobbysHandler(req, res) {

  let { filter } = req.body || {};

  // basic validation
  if (typeof filter !== "string") {
    return res.status(400);
  }

  if (!filter || filter.trim() === "") {
    filter = "%";
  }

  connection.query("SELECT * FROM lobby WHERE name LIKE ?", [filter], (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Cannot find any lobby", error: err });
    }

    return res.status(200).json({ results });
  });
}