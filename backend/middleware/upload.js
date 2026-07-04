import multer from "multer";

// Files are received in memory, then streamed to Cloudinary in the controller.
// This keeps the server stateless (important for Render's ephemeral filesystem).
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const isImage = file.mimetype.startsWith("image/");
  const isVideo = file.mimetype.startsWith("video/");
  if (isImage || isVideo) cb(null, true);
  else cb(new Error("Only image and video files are allowed"), false);
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB max per file
});
