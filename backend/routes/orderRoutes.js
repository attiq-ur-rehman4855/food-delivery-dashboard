const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const auth = require("../middleware/authMiddleware");

// Create New Order
router.post("/place", auth, async (req, res) => {
  try {
    const { restaurantId, items, totalAmount, address } = req.body;

    const newOrder = new Order({
      customerId: req.user.id,
      restaurantId,
      items,
      totalAmount,
      address,
    });

    await newOrder.save();
    res
      .status(201)
      .json({ msg: "Order placed successfully!", order: newOrder });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
});

// Get orders for a specific restaurant
router.get("/restaurant-orders", auth, async (req, res) => {
  try {
    // Sirf wahi orders jo is logged-in restaurant owner ke hain
    const orders = await Order.find({ restaurantId: req.user.id })
      .populate("customerId", "name phone") // Customer ki details bhi le aao
      .sort({ createdAt: -1 }); // New orders top par
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching orders" });
  }
});

// Update Order Status (Pending -> Preparing -> Out for Delivery -> Delivered)
router.patch("/update-status/:orderId", auth, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.orderId,
      { status },
      { new: true },
    );
    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: "Status update failed" });
  }
});

// Get logged-in customer's orders
router.get("/my-orders", auth, async (req, res) => {
  try {
    const orders = await Order.find({ customerId: req.user.id })
      .populate("restaurantId", "name")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching orders" });
  }
});

// Get orders for Delivery Agent
router.get('/delivery-orders', auth, async (req, res) => {
    try {
        // Sirf wo orders jo delivery ke liye tayar hain
        const orders = await Order.find({ 
            status: { $in: ["Preparing", "Out for Delivery"] } 
        })
        .populate('restaurantId', 'name address')
        .populate('customerId', 'name')
        .sort({ createdAt: -1 });
        
        res.json(orders);
    } catch (err) {
        res.status(500).json({ msg: "Server Error" });
    }
});

// Order Delivery Mark as Done
router.patch("/complete-delivery/:orderId", auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);

    if (!order) return res.status(404).json({ msg: "Order not found" });

    order.status = "Delivered";
    await order.save();

    res.json({ msg: "Order Delivered Successfully! ✅", order });
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

//  Customer ke liye: Tamam purane orders (Delivered)
router.get("/customer-history", auth, async (req, res) => {
  try {
    const orders = await Order.find({
      customerId: req.user.id,
      status: "Delivered",
    })
      .populate("restaurantId", "name")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching history" });
  }
});

//  Restaurant ke liye: Total Earnings aur Delivered orders
router.get("/restaurant-stats", auth, async (req, res) => {
  try {
    const orders = await Order.find({
      restaurantId: req.user.id,
      status: "Delivered",
    });
    const totalEarnings = orders.reduce(
      (sum, order) => sum + order.totalAmount,
      0,
    );
    res.json({ totalOrders: orders.length, totalEarnings, orders });
  } catch (err) {
    res.status(500).json({ msg: "Error fetching stats" });
  }
});

module.exports = router;
