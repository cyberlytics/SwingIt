import mysql from "mysql2";
import crypto from "crypto";

import { connection } from "../db/db.js";

export function registerUserHandler(req, res) {
  const username = req.body.username;
  const password = req.body.password;

  // basic validation
  if (!username || typeof username !== "string" || username.trim() === "") {
    return res.status(400).json({ error: "Invalid or missing username." });
  }

  if (!password || typeof password !== "string" || password.trim() === "") {
    return res.status(400).json({ error: "Invalid or missing password." });
  }

  const hashedPassword = crypto.createHash("sha256")
                               .update(req.body.password)
                               .digest("base64");

  connection.query("INSERT INTO users (username, password) VALUES (?, ?)", [username, hashedPassword], (err, rows, fields) => {
    if (err) {
      return res.status(500).json({ message: "Cannot register user", error: err });
    }

    return res.status(200);
  });
}