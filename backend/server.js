require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const app = express();
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');


// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json()); // Body parser
app.use('/uploads', express.static('uploads'));
app.use('/api/menu', menuRoutes);
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/orders', orderRoutes)

// app.get('/', (req, res) => res.send('API Running... 🚀'));



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));