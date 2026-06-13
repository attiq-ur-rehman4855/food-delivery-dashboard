import { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { cartItems, cartTotal, updateQuantity, removeFromCart, clearCart } = useContext(CartContext);
    const [address, setAddress] = useState('');
    const navigate = useNavigate();

    const handlePlaceOrder = async () => {
        if (cartItems.length === 0) return alert("Your cart is empty!");
        if (!address) return alert("Please enter your delivery address!");
        
        const orderData = {
            restaurantId: cartItems[0].restaurantId,
            items: cartItems.map(item => ({
                menuId: item._id,
                name: item.name,
                quantity: item.quantity,
                price: item.price
            })),
            totalAmount: cartTotal,
            address: address
        };

        const res = await fetch('http://localhost:5000/api/orders/place', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'x-auth-token': localStorage.getItem('token')
            },
            body: JSON.stringify(orderData)
        });

        if (res.ok) {
            alert("🎉 Order Placed Successfully!");
            clearCart();
            navigate('/dashboard');
        } else {
            alert("Failed to place order.");
        }
    };

    return (
        <div className="p-4 md:p-8 max-w-2xl mx-auto min-h-screen bg-gray-50">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Review Your Order 🛍️</h2>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border mb-6">
                <h3 className="font-bold mb-4 border-b pb-2 text-gray-700">Order Summary</h3>
                {cartItems.length === 0 ? (
                    <p className="text-gray-500 py-4 text-center">Cart is empty. Add some food! 🍔</p>
                ) : (
                    cartItems.map(item => (
                        <div key={item._id} className="flex flex-col sm:flex-row justify-between items-center py-4 border-b last:border-0">
                            <div className="mb-2 sm:mb-0 text-center sm:text-left">
                                <p className="font-semibold text-gray-800">{item.name}</p>
                                <p className="text-sm text-orange-600 font-bold">${item.price}</p>
                            </div>
                            
                            <div className="flex items-center gap-4">
                                {/* Quantity Controls */}
                                <div className="flex items-center border rounded-lg bg-gray-50">
                                    <button onClick={() => updateQuantity(item._id, 'dec')} className="px-3 py-1 hover:bg-gray-200">-</button>
                                    <span className="px-3 font-bold text-sm">{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item._id, 'inc')} className="px-3 py-1 hover:bg-gray-200">+</button>
                                </div>
                                
                                {/* Remove Button */}
                                <button onClick={() => removeFromCart(item._id)} className="text-red-500 hover:text-red-700 text-sm font-medium">
                                    Remove
                                </button>
                                
                                <span className="font-bold text-gray-700 w-16 text-right">${item.price * item.quantity}</span>
                            </div>
                        </div>
                    ))
                )}
                
                <div className="mt-4 pt-4 flex justify-between font-bold text-xl text-orange-600">
                    <span>Total Amount</span>
                    <span>${cartTotal}</span>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
                <h3 className="font-bold mb-4 text-gray-700">Delivery Address</h3>
                <textarea 
                    placeholder="Enter your street address, house number, and city..."
                    className="w-full border p-3 rounded-lg mb-4 h-24 focus:ring-2 focus:ring-orange-500 outline-none transition"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                />
                <button 
                    disabled={cartItems.length === 0}
                    onClick={handlePlaceOrder}
                    className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition disabled:bg-gray-400"
                >
                    Confirm & Place Order
                </button>
            </div>
        </div>
    );
};

export default Checkout;