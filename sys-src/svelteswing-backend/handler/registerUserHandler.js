import mysql from "mysql2";
import crypto from "crypto";

import { connection } from "../db/db.js";

export function registerUserHandler(req, res) {
  const { username, password } = req.body || {};

  // basic validation
  if (!username || !password) {
    return res.status(400).json({ message: "Request has no body." });
  }

  if (typeof username !== "string" || username.trim() === "") {
    return res.status(400).json({ message: "Invalid or missing username." });
  }

  if (typeof password !== "string" || password.trim() === "") {
    return res.status(400).json({ message: "Invalid or missing password." });
  }

  const hashedPassword = crypto.createHash("sha256")
                               .update(req.body.password)
                               .digest("base64");

  connection.query("INSERT INTO user (username, password) VALUES (?, ?)", [username, hashedPassword], (err) => {
    if (err) {
      return res.status(500).json({ message: "User already exists", error: err });
    }

    return res.status(200).json({message: "Registration successful"});
  });
}
