const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const Menu = require('../models/Menu');
const auth = require('../middleware/authMiddleware');

// Add New Menu Item
router.post('/add', auth, upload.single('image'), async (req, res) => {
    try {
        const { name, description, price, category } = req.body;
        const newItem = new Menu({
            restaurantId: req.user.id,
            name,
            description,
            price,
            category,
            image: req.file ? `/uploads/${req.file.filename}` : ''
        });
        await newItem.save();
        res.status(201).json(newItem);
    } catch (err) {
        res.status(500).json({ msg: "Server Error" });
    }
});
// Get Restaurant Specific Menu
router.get('/my-menu', auth, async (req, res) => {
    try {
        const items = await Menu.find({ restaurantId: req.user.id });
        res.json(items);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});
// Get Menu by Restaurant ID (Public for Customers)
router.get('/restaurant/:resId', async (req, res) => {
    try {
        const items = await Menu.find({ restaurantId: req.params.resId, isAvailable: true });
        res.json(items);
    } catch (err) {
        res.status(500).json({ msg: "Error fetching menu" });
    }
});
// To delete menu item
router.delete("/:id", auth, async (req, res) => {
    const MenuItem=Menu
  try {
    console.log("DELETE ID:", req.params.id);
    console.log("USER:", req.user);

    const deletedItem = await MenuItem.findByIdAndDelete(req.params.id);

    if (!deletedItem) {
      return res.status(404).json({ msg: "Menu item not found" });
    }

    res.json({ msg: "Deleted successfully" });
  } catch (err) {
    console.error("DELETE ERROR:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
});


module.exports = router;