import express from "express";
import { upload } from "../middleware/upload.js";
import { uploadFiles, deleteFile } from "../controllers/uploadController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// supports upload from mobile / laptop / drag-drop / camera — all just send files as multipart form-data
router.post("/", protect, adminOnly, upload.array("files", 10), uploadFiles);
router.post("/delete", protect, adminOnly, deleteFile);

export default router;
