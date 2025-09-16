import mongoose from "mongoose";

const songSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  songUrl: { type: String, required: true },
  thumbnailUrl: { type: String },
  album: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Album",
  },
});

const Song = mongoose.model("Song", songSchema);

export default Song;
