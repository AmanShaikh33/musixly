import { v2 as cloudinary } from "cloudinary";
import Album from "../models/Album.js";

// ✅ Add Album
export const addAlbum = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Album name is required" });
    }

    let thumbnailUrl = "";

    if (req.files && req.files.thumbnail && req.files.thumbnail[0]) {
      const fileBuffer = req.files.thumbnail[0].buffer;

      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "album_thumbnails" },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );
        stream.end(fileBuffer);
      });

      thumbnailUrl = result.secure_url;
    }

    const newAlbum = new Album({
      name,
      description,
      thumbnail: thumbnailUrl,
    });

    await newAlbum.save();

    res.status(201).json({
      message: "Album created successfully",
      album: newAlbum,
    });
  } catch (error) {
    console.error("Add album error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// ✅ List All Albums
export const listAllAlbums = async (req, res) => {
  try {
    const albums = await Album.find().sort({ createdAt: -1 });
    res.status(200).json(albums);
  } catch (error) {
    console.error("List albums error:", error);
    res.status(500).json({ message: "Failed to fetch albums" });
  }
};



// ✅ Delete Album
export const deleteAlbum = async (req, res) => {
  try {
    const { id } = req.params;

    const album = await Album.findById(id);
    if (!album) return res.status(404).json({ message: "Album not found" });

    // Optional: delete thumbnail from Cloudinary
    if (album.thumbnail) {
      const parts = album.thumbnail.split("/");
      const filename = parts[parts.length - 1].split(".")[0];
      const folder = parts[parts.length - 2];
      const publicId = `${folder}/${filename}`;

      await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
    }

    await Album.findByIdAndDelete(id);

    res.status(200).json({ message: "Album deleted successfully" });
  } catch (error) {
    console.error("Delete album error:", error);
    res.status(500).json({ message: "Failed to delete album" });
  }
};
