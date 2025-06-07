import jwt from "jsonwebtoken";
import { config } from "../config.js";

const JWT_SECRET = config.jwtSecret;

export function authHandler(req, res) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401);
  }

  try {
    const user = jwt.verify(token, JWT_SECRET);
    req.username = user;
    next(); //fuehrt zu eigentlichem Endpoint
  } 
  catch (err) {
    return res.status(401);
  }
}
