const express = require("express");

const router = express.Router();

const {
  createOrder,
  getOrders,
  updateOrderStatus,
} = require(
  "../controllers/orderController"
);

// Create Order
router.post("/", createOrder);

// Get Orders
router.get("/", getOrders);

// Update Order Status
router.put(
  "/:id",
  updateOrderStatus
);

module.exports = router;