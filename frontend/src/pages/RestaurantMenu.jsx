import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const navigate = useNavigate();
  const [menu, setMenu] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // 1. Search state add ki
  const { addToCart, cartItems, cartTotal } = useContext(CartContext);

  useEffect(() => {
    fetch(`http://localhost:5000/api/menu/restaurant/${resId}`)
      .then((res) => res.json())
      .then((data) => setMenu(data));
  }, [resId]);

  // 2. Menu ko filter karne ki logic
  const filteredMenu = menu.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h2 className="text-3xl font-bold text-orange-600">Menu 🍕</h2>
        
        {/* 3. Search Bar for Items */}
        <div className="w-full md:w-80">
          <input
            type="text"
            placeholder="Search for dishes (e.g. Pizza, Burger)..."
            className="w-full p-3 rounded-lg border border-gray-200 shadow-sm focus:ring-2 focus:ring-orange-500 outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* 4. Display Results */}
      {filteredMenu.length === 0 ? (
        <div className="text-center py-20 text-gray-400 italic">
          No dishes found matching your search. 😕
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredMenu.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition p-3 flex flex-col justify-between"
            >
              <div>
                <div className="w-full h-32 mb-3 overflow-hidden rounded-md bg-gray-100">
                  <img
                    src={`http://localhost:5000${item.image}`}
                    alt={item.name}
                    className="w-full h-full object-contain"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=Food'; }}
                  />
                </div>
                <h3 className="font-semibold text-sm text-gray-800 truncate">
                  {item.name}
                </h3>
                <p className="text-orange-600 font-bold text-sm mt-1">
                  ${item.price}
                </p>
                <p className="text-gray-500 text-xs mt-1 line-clamp-2">
                  {item.description}
                </p>
              </div>

              <button
                onClick={() => addToCart(item)}
                className="mt-3 w-full bg-orange-500 text-white py-1.5 rounded-md text-xs font-semibold hover:bg-orange-600 transition"
              >
                Add to Cart 🛒
              </button>
            </div>
          ))}
        </div>
      )}

      {/* --- Floating Cart Button --- */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-10 right-10 z-50">
          <button
            onClick={() => navigate('/checkout')}
            className="bg-orange-600 text-white px-6 py-4 rounded-full shadow-2xl font-bold flex items-center gap-3 hover:scale-105 transition-transform border-2 border-white"
          >
            <span className="bg-white text-orange-600 rounded-full w-6 h-6 flex items-center justify-center text-xs">
              {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
            View Cart | ${cartTotal}
          </button>
        </div>
      )}
    </div>
  );
};

export default RestaurantMenu;