import jwt from "jsonwebtoken";
import { config } from "../config.js";

const JWT_SECRET = config.jwtSecret;

export function authHandler(req, res, next) {
  const header = req.get("Authorization");

  // if the header is not present or is not in Bearer token format,
  // return 401 Unauthorized
  if (!header || !header.startsWith("Bearer ")) {
    return res.sendStatus(401);
  }
  const token = header.split(" ")[1]; // we need only the <token> part from "Bearer <token>"

  if (!token) {
    return res.send(401);
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // attach user info to request
    next(); 
  } 
  catch (err) {
    return res.status(401).json({message: "Could not validate token", error: err});
  }
}
