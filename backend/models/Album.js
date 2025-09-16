import mongoose from "mongoose";

const albumSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String }, // ✅ Add this line
  thumbnail: { type: String },   // optional image
});

const Album = mongoose.model("Album", albumSchema);

export default Album;
