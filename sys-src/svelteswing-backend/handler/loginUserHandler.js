import mysql from "mysql2";
import crypto from "crypto";

import { connection } from "../db/db.js";

export function loginUserHandler(req, res) {
  const { username, password } = req.body || {};

  // basic validation
  if (!username || !password) {
    return res.status(400).json({ error: "Request has no body." });
  }

  if (typeof username !== "string" || username.trim() === "") {
    return res.status(400).json({ error: "Invalid or missing username." });
  }

  if (typeof password !== "string" || password.trim() === "") {
    return res.status(400).json({ error: "Invalid or missing password." });
  }

  const hashedPassword = crypto.createHash("sha256")
                               .update(req.body.password)
                               .digest("base64");

  connection.query("SELECT password FROM users WHERE username=?", [username], (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Cannot find password of "+username, error: err });
    }

    const matchedUser = results.find(row => row.password === hashedPassword);

    if(matchedUser){
        return res.status(200);
    }
    else{
        return res.status(401);
    }
  });
}