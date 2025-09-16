// models/HomeSection.js
import mongoose from "mongoose";

const homeSectionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ["Album", "Song"], required: true },
  items: [{ type: mongoose.Schema.Types.ObjectId, refPath: "type" }],
});

export const HomeSection = mongoose.model("HomeSection", homeSectionSchema);
