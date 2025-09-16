import { v2 as cloudinary } from "cloudinary";
import Song from "../models/Song.js";

// ✅ Add Song (already done by you)
export const addSong = async (req, res) => {
  try {
    const { name, description, album } = req.body;

    if (!req.files?.song || !req.files?.thumbnail) {
      return res.status(400).json({ message: "Both song and thumbnail are required" });
    }

    const songBuffer = req.files.song[0].buffer;
    const thumbBuffer = req.files.thumbnail[0].buffer;

    // Upload song to Cloudinary
    const songUpload = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: "video", // for audio files
          folder: "songs",
        },
        (err, result) => {
          if (err) return reject(err);
          resolve(result);
        }
      );
      stream.end(songBuffer); // ✅ safe call
    });

    // Upload thumbnail to Cloudinary
    const thumbUpload = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "thumbnails",
        },
        (err, result) => {
          if (err) return reject(err);
          resolve(result);
        }
      );
      stream.end(thumbBuffer); // ✅ safe call
    });

    // Create the song in DB
    const newSong = await Song.create({
      name,
      description,
      songUrl: songUpload.secure_url,
      thumbnailUrl: thumbUpload.secure_url,
      album,
    });

    res.status(201).json({ message: "Song uploaded successfully", song: newSong });
  } catch (err) {
    console.error("❌ Error uploading song:", err);
    res.status(500).json({ message: "Internal Server Error", error: err.message });
  }
};




// ✅ List All Songs
export const listAllSongs = async (req, res) => {
  try {
    const songs = await Song.find().populate("album", "name thumbnail");
    res.status(200).json(songs);
  } catch (error) {
    console.error("❌ Failed to list songs:", error);
    res.status(500).json({ message: "Failed to fetch songs" });
  }
};



// ✅ Delete Song
export const deleteSong = async (req, res) => {
  try {
    const { id } = req.params;

    const song = await Song.findById(id);
    if (!song) return res.status(404).json({ message: "Song not found" });

    // Extract public IDs from Cloudinary URLs
    const getPublicId = (url) => {
      const parts = url.split("/");
      const fileName = parts[parts.length - 1].split(".")[0]; // removes .mp3 or .jpg
      return parts.slice(-2, -1)[0] + "/" + fileName; // folder/filename
    };

    const songPublicId = getPublicId(song.songUrl);
    const thumbPublicId = getPublicId(song.thumbnailUrl);

    // Delete files from Cloudinary
    await cloudinary.uploader.destroy(songPublicId, { resource_type: "video" });
    await cloudinary.uploader.destroy(thumbPublicId, { resource_type: "image" });

    // Delete from DB
    await Song.findByIdAndDelete(id);

    res.status(200).json({ message: "Song deleted successfully" });

  } catch (error) {
    console.error("❌ Error deleting song:", error);
    res.status(500).json({ message: "Failed to delete song" });
  }
};
