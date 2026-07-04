import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";

function streamUpload(fileBuffer, options) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      options,
      (err, result) => {
        console.log("Cloudinary Error:", err);
        console.log("Cloudinary Result:", result);

        if (err) {
          return reject(err);
        }

        resolve(result);
      }
    );

    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
}

// POST /api/upload  — accepts multiple images and/or videos (field name: "files")
// Images are auto-compressed & optimized by Cloudinary (quality:auto, format:auto).
export async function uploadFiles(req, res) {
  try {
    console.log("Upload route hit");
    console.log(req.files);

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No files received" });
    }

    const results = await Promise.all(
      req.files.map((file) => {
        const isVideo = file.mimetype.startsWith("video/");

        return streamUpload(file.buffer, {
          folder: "muskan-raj-fashion/products",
          resource_type: isVideo ? "video" : "image",
          quality: "auto",
          fetch_format: "auto",
        }).then((r) => ({
          url: r.secure_url,
          publicId: r.public_id,
          type: isVideo ? "video" : "image",
        }));
      })
    );

    return res.status(201).json({ files: results });

  } catch (error) {
    console.error("UPLOAD ERROR:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function deleteFile(req, res) {
  const { publicId, resourceType = "image" } = req.body;
  if (!publicId) return res.status(400).json({ message: "publicId is required" });
  await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  res.json({ message: "File deleted" });
}
