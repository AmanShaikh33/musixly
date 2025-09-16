// uploadMiddleware.js
import multer from "multer";

const storage = multer.memoryStorage();

const uploadFiles = multer({ storage }).fields([
  { name: "song", maxCount: 1 },
  { name: "thumbnail", maxCount: 1 },
]);

export default uploadFiles;
