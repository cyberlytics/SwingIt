import mysql from "mysql2";
import { connection } from "../db/db.js";

export function searchLobbysHandler(req, res) {
  let { filter } = req.body || {};

  // basic validation
  if (typeof filter !== "string") {
    return res.status(400).json({ message: "Invalid filter provided." });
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
      console.error("Error fetching lobbies:", err);
      return res.status(500).json({ message: "Cannot find any lobby", error: err });
    }

    return res.status(200).json({ results });
  });
}

export function playerNameHandler(req, res) {
  let { lobby_id } = req.body || {};

  // Basic validation for lobby_id
  if (typeof lobby_id === "undefined" || lobby_id === null || isNaN(parseInt(lobby_id))) {
    return res.status(400).json({ message: "A valid lobby_id is required." });
  }

  const query = `
    SELECT u.username
    FROM user u
    JOIN lobby_user lu ON u.id = lu.user_id
    WHERE lu.lobby_id = ?;
  `;
  const params = [lobby_id];

  connection.query(query, params, (err, results) => {
    if (err) {
      console.error("Error fetching player names:", err);
      return res.status(500).json({ message: "Cannot retrieve player names for this lobby.", error: err });
    }

    // Extract just the usernames for the response
    const playerNames = results.map(row => row.username);
    return res.status(200).json({ playerNames });
  });
}