const express = require("express");

const {
  addToCart,
  getCart,
  removeFromCart,
} = require("../controllers/cartController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// 🛒 Cart routes
router.post("/add", protect, addToCart);
router.get("/", protect, getCart);
router.post("/remove", protect, removeFromCart);

module.exports = router;