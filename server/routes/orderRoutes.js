const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

const { protect, admin } = require("../middleware/authMiddleware");


// 🛒 PLACE ORDER (USER)
router.post("/place", protect, placeOrder);


// 📦 GET LOGGED-IN USER ORDERS
router.get("/my", protect, getUserOrders);


// 📊 GET ALL ORDERS (ADMIN ONLY)
router.get("/", protect, admin, getAllOrders);


// 🔄 UPDATE ORDER STATUS (ADMIN ONLY)
router.put("/:id", protect, admin, updateOrderStatus);


module.exports = router;