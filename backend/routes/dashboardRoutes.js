import express from "express";
import { dashboardStats } from "../controllers/dashboardController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();
router.get("/stats", protect, adminOnly, dashboardStats);
export default router;
