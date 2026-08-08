import express from "express";
import {
  placeOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/order.controller.js";
import { protect, restrictTo } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Customer routes
router.post("/", protect, placeOrder);
router.get("/my", protect, getMyOrders);
router.get("/:id", protect, getOrderById);

// Admin routes
router.get("/", protect, restrictTo("ADMIN", "SUPER_ADMIN"), getAllOrders);
router.put(
  "/:id/status",
  protect,
  restrictTo("ADMIN", "SUPER_ADMIN"),
  updateOrderStatus,
);

export default router;
