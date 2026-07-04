import express from "express";
import { listReviews, addReview } from "../controllers/reviewController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();
router.get("/:productId", listReviews);
router.post("/:productId", protect, addReview);
export default router;
