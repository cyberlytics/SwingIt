import jwt from "jsonwebtoken";
import { config } from "../config.js";

const JWT_SECRET = config.jwtSecret;

export function authHandler(req, res, next) {
  const header = req.get("Authorization");
  var token = header.split(" ")[1] // we need only the <token> part from "Bearer <token>"

  if (!token) {
    return res.send(401);
  }

  try {
    jwt.verify(token, JWT_SECRET)
    next(); 
  } 
  catch (err) {
    return res.status(401).json({message: "Could not validate token", error: err});
  }
}
