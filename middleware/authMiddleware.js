
import jwt from "jsonwebtoken";
import user from "../models/user.js";

export const authenticate = async (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ message: "no token provided" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, "secret_key");
    req.user = await user.findByPk(decoded.id);
    if (!req.user) return res.status(401).json({ message: "invalid token user" });
    next();
  } catch (err) {
    res.status(403).json({ message: "invalid token" });
  }
};