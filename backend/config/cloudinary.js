import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";

// Load .env here too — in ES modules all imports run before any other
// top-level code in server.js, so relying on server.js's dotenv.config()
// running "first" doesn't work if this file gets imported as part of that
// import chain. Calling it here guarantees the env vars exist before
// cloudinary.config() runs, no matter the import order.
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary;
