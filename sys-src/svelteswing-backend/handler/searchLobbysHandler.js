import mysql from "mysql2";

import { connection } from "../db/db.js";

export function searchLobbysHandler(req, res) {

  let { filter } = req.body || {};

  // basic validation
  if (typeof filter !== "string") {
    return res.status(400);
  }

  // base query
  let query = "SELECT * FROM lobby";
  let params = [];

  // only if filter is provided filter the results
  if (filter && filter.trim() !== "") {
    query += " WHERE name LIKE ?";
    params.push(`%${filter}%`);
  }

  connection.query(query, params, (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Cannot find any lobby", error: err });
    }

    return res.status(200).json({ results });
  });
}