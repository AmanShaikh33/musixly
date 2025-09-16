// controllers/adminController.js
import { Admin } from "../models/Admin.js";
import bcrypt from "bcrypt";
import generateToken from "../utils/generateToken.js";
import TryCatch from "../utils/tryCatch.js";



export const loginAdmin = TryCatch(async (req, res) => {
  let { email, password } = req.body;

  // Clean input
  email = email.trim().toLowerCase();
  password = password.trim();

  // Hardcoded admin credentials
  const ADMIN_EMAIL = "admin@musixly.com";
  const ADMIN_PASSWORD_HASH = await bcrypt.hash("admin123", 10); // hash once

  if (email !== ADMIN_EMAIL) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, ADMIN_PASSWORD_HASH);
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  // Generate token (as before)
  generateToken("hardcoded-admin-id", res); // you can use any unique ID

  res.status(200).json({
    message: "Admin logged in",
    admin: {
      _id: "hardcoded-admin-id",
      name: "Super Admin",
      email: ADMIN_EMAIL,
    },
  });
});


export const getAdminProfile = TryCatch(async (req, res) => {
  const admin = await Admin.findById(req.user.id).select("-password");
  res.json({ admin });
});

export const logoutAdmin = TryCatch((req, res) => {
  res.cookie("token", "", { maxAge: 0 });
  res.json({ message: "Admin logged out successfully" });
});

export const createHomeSection = TryCatch(async (req, res) => {

  const { title, type, items } = req.body;
  
  

})


