// controller/publicController.js
import Album from '../models/Album.js';
import Song from '../models/Song.js';

export const listAllAlbums = async (req, res) => {
  try {
    const albums = await Album.find().sort({ createdAt: -1 });
    res.status(200).json({ albums });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch albums' });
  }
};

export const listAllSongs = async (req, res) => {
  try {
    const songs = await Song.find().sort({ createdAt: -1 });
    res.status(200).json({ songs });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch songs' });
  }
};
