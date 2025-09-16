import multer from "multer";

const storage = multer.memoryStorage();

const uploadSingleFile = multer({ storage }).fields([
  { name: "thumbnail", maxCount: 1 }
]);

export default uploadSingleFile;
