import express from "express";
import {
  loginAdmin,
  getAdminProfile,
  logoutAdmin,
} from "../controller/adminController.js";
import { verifyAdmin } from "../middleware/verifyAdmin.js";
import uploadFiles  from "../middleware/uploadMiddleware.js"
import { addSong , 
        listAllSongs,
        deleteSong
} from "../controller/songController.js";
import { addAlbum ,listAllAlbums,
  deleteAlbum } from "../controller/albumController.js";
import uploadSingleFile from "../middleware/uploadSingleFile.js";
import {
  createSection,
  addItemToSection,
  getAllSections,
} from "../controller/sectionController.js";


const router = express.Router();

router.post("/login", loginAdmin);
router.get("/me", verifyAdmin, getAdminProfile);
router.get("/logout", logoutAdmin);
router.post("/addsong", uploadFiles, addSong)
router.post("/addalbum", uploadSingleFile, addAlbum);
router.get("/songs", verifyAdmin, listAllSongs);
router.delete("/deletesong/:id", deleteSong);
router.get("/albums", listAllAlbums);
router.delete("/deletealbum/:id", deleteAlbum);

router.post("/section", createSection);
router.put("/section/:id/add-item", addItemToSection);
router.get("/sections", getAllSections);

export default router;
