import jwt from "jsonwebtoken";
import { configDotenv } from "dotenv";
configDotenv();

export default function authenticate(req, res, next) {
  const token = req.header("x-auth-token");
  if (!token) {
    return res.status(401).send("Access denied, no token is provided.");
  }

  try {
    const decodedToken= jwt.verify(token, process.env.SECRET);
    req.user=decodedToken
    console.log('Authenticated.'); 
    next();
  } catch (err) {
    console.log("Token is invalid or expired.", err);
    return res.status(403).send("Token is invalid or expired.");
  }
}
