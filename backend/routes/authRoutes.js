const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const User = require('../models/User');

router.post('/register', register);
router.post('/login', login);
// Get all restaurants
router.get('/restaurants', async (req, res) => {
    try {
        // Sirf wo users jin ka role 'restaurant' hai
        const restaurants = await User.find({ role: 'restaurant' }).select('-password');
        res.json(restaurants);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;