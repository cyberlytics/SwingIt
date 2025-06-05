import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export function authHandler(req, res, next) {
  const header = req.get("Authorization");
  var token = header.split(" ")[1] // we need only the <token> part from "Bearer <token>"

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
