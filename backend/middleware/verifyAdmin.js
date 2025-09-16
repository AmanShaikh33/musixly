import jwt from "jsonwebtoken";
import { Admin } from "../models/Admin.js";

export const verifyAdmin = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: "Not authorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SEC);
    const admin = await Admin.findById(decoded.id);

    if (!admin) return res.status(403).json({ message: "Access denied" });

    req.user = admin;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
