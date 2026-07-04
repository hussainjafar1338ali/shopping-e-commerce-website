import express from "express";
import {
  listProducts, getProduct, createProduct, updateProduct,
  deleteProduct, toggleVisibility, updateStock, inventoryReport,
} from "../controllers/productController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.get("/", listProducts);
router.get("/admin/inventory", protect, adminOnly, inventoryReport);
router.get("/:id", getProduct);

router.post("/", protect, adminOnly, createProduct);
router.put("/:id", protect, adminOnly, updateProduct);
router.delete("/:id", protect, adminOnly, deleteProduct);
router.patch("/:id/visibility", protect, adminOnly, toggleVisibility);
router.patch("/:id/stock", protect, adminOnly, updateStock);

export default router;
