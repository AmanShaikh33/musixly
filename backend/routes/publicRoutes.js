import express from 'express';
import { listAllAlbums , listAllSongs } from '../controller/publicController.js';

const router = express.Router();

router.get('/albums' , listAllAlbums);
router.get('/songs', listAllSongs);

export default router;
