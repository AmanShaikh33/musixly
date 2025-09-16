import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDb } from "./database/db.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import userRoutes from './routes/userRoutes.js';
import publicRoutes from './routes/publicRoutes.js'
import cloudinary from "cloudinary";

dotenv.config();

cloudinary.v2.config({
  cloud_name: process.env.Cloudinary_Cloud_Name,
  api_key: process.env.Cloudinary_Api,
  api_secret: process.env.Cloudinary_Secret
})

const app = express();

// ✅ Middleware
app.use(cors({
  origin: "http://localhost:5173", // your React app URL
  credentials: true,
  maxAge: 14400,
}));

app.use(express.json()); // Parse JSON body
app.use(cookieParser()); // Parse cookies

// ✅ Health check route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ✅ Auth routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);
app.use("/api/public", publicRoutes);

// ✅ Start server
const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  connectDb();
});
