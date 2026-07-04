import express from "express";
import { createRazorpayOrder, verifyAndCreateOrder } from "../controllers/paymentController.js";

const router = express.Router();

router.post("/create-order", createRazorpayOrder);
router.post("/verify", verifyAndCreateOrder);

export default router;
