import express from "express";
import jwt from "jsonwebtoken";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";

const router = express.Router();

// Middleware to verify JWT
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// POST /checkout - place order
router.post("/checkout", authMiddleware, async (req, res) => {
  try {
    const { name, email } = req.body;

    const cart = await Cart.findOne({ user: req.userId }).populate("items.product");
    if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Cart is empty" });

    const total = cart.items.reduce((sum, item) => sum + item.product.price * item.qty, 0);

    const newOrder = new Order({
      user: req.userId,
      items: cart.items,
      total,
      name,
      email
    });

    await newOrder.save();

    // Clear cart after checkout
    cart.items = [];
    await cart.save();

    res.json({ message: "Order placed successfully", order: newOrder });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /orders - user order history
router.get("/", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId }).populate("items.product").sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
