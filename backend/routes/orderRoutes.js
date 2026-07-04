import express from "express";
import {
  createOrder, myOrders, trackOrder, listAllOrders, updateOrderStatus,
} from "../controllers/orderController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.post("/", createOrder); // guest checkout allowed; protect optionally applied client-side
router.get("/mine", protect, myOrders);
router.get("/:id/track", trackOrder);

router.get("/", protect, adminOnly, listAllOrders);
router.patch("/:id/status", protect, adminOnly, updateOrderStatus);

export default router;
