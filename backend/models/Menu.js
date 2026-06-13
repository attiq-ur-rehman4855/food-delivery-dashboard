const mongoose = require('mongoose');

const MenuSchema = new mongoose.Schema({
    // Is se pata chalay ga ke ye dish kis restaurant ki hy
    restaurantId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    name: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String 
    },
    price: { 
        type: Number, 
        required: true 
    },
    category: { 
        type: String, 
        required: true,
        enum: ['Fast Food', 'Desi', 'Drinks', 'Desserts'] 
    },
    image: { 
        type: String 
    },
    isAvailable: { 
        type: Boolean, 
        default: true 
    }
}, { timestamps: true });

module.exports = mongoose.model('Menu', MenuSchema);