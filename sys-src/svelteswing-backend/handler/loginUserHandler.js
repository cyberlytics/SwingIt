import crypto from "crypto";
import jwt from "jsonwebtoken";
import { connection } from "../db/db.js";
import { config } from "../config.js";

const JWT_SECRET = config.jwtSecret;

if (!JWT_SECRET) {
  throw new Error("Missing JWT_SECRET in .env");
}

export function loginUserHandler(req, res) {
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

  connection.query("SELECT * FROM user WHERE username=?", [username], (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Cannot find password of "+username, error: err });
    }

    const user = results[0];

	if(user == null){
        return res.status(401).json({ message: "Invalid username or password." });
	} 

    if(user.password === hashedPassword){
        const token = jwt.sign(
          { id: user.id, username: user.username },
          JWT_SECRET,
          { expiresIn: "1h" }
        );
        return res.status(200).json({id: user.id, token: token});
    }
    else{
        return res.status(401).json({ message: "Invalid username or password." });
    }
  });
}
