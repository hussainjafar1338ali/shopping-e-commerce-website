import express from "express";
import {
  listBanners, listAllBanners, createBanner, updateBanner, deleteBanner,
} from "../controllers/bannerController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.get("/", listBanners);
router.get("/all", protect, adminOnly, listAllBanners);
router.post("/", protect, adminOnly, createBanner);
router.put("/:id", protect, adminOnly, updateBanner);
router.delete("/:id", protect, adminOnly, deleteBanner);

export default router;
