import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user, logout, token, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  if (user?.role && !sessionStorage.getItem("activeRole")) {
    sessionStorage.setItem("activeRole", user.role);
  }

  const activeRole = sessionStorage.getItem("activeRole");

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen font-bold text-orange-500 animate-pulse">
        Checking Session...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md p-4 flex justify-between items-center px-8 sticky top-0 z-50">
        <h1 className="text-xl font-bold text-orange-600">FoodDash 🍔</h1>
        <div className="flex items-center gap-6">
          {token && user ? (
            <>
              <span className="font-medium text-gray-700 hidden md:block">
                Welcome, <span className="text-orange-500">{user?.name}</span> (
                {activeRole})
              </span>
              <button
                onClick={() => {
                  sessionStorage.removeItem("activeRole");
                  logout();
                }}
                className="bg-red-500 text-white px-4 py-1.5 rounded-lg hover:bg-red-600 transition font-medium"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-orange-500 text-white px-6 py-1.5 rounded-lg hover:bg-orange-600 transition font-medium"
            >
              Login
            </Link>
          )}
        </div>
      </nav>

      <div className="p-8">
        {token && user ? (
          <>
            {activeRole === "restaurant" && <RestaurantPanel />}
            {activeRole === "customer" && <CustomerPanel />}
            {activeRole === "delivery" && <DeliveryPanel />}
          </>
        ) : (
          <div className="text-center mt-20">
            <h2 className="text-2xl font-semibold text-gray-400">
              Please login to access your dashboard.
            </h2>
          </div>
        )}
      </div>
    </div>
  );
};

// --- RESTAURANT PANEL ---
const RestaurantPanel = () => {
  const [showForm, setShowForm] = useState(false);
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);

  const fetchMenu = async () => {
    const res = await fetch("http://localhost:5000/api/menu/my-menu", {
      headers: { "x-auth-token": localStorage.getItem("token") },
    });
    const data = await res.json();
    if (res.ok) setMenuItems(data);
  };

  const fetchOrders = async () => {
    const res = await fetch(
      "http://localhost:5000/api/orders/restaurant-orders",
      {
        headers: { "x-auth-token": localStorage.getItem("token") },
      },
    );
    const data = await res.json();
    if (res.ok) setOrders(data);
  };

  const updateStatus = async (orderId, newStatus) => {
    const res = await fetch(
      `http://localhost:5000/api/orders/update-status/${orderId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-auth-token": localStorage.getItem("token"),
        },
        body: JSON.stringify({ status: newStatus }),
      },
    );
    if (res.ok) fetchOrders();
  };
  const deleteDish = async (id) => {
    if (!window.confirm("Are you sure you want to delete this dish?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/menu/${id}`, {
        method: "DELETE",
        headers: {
          "x-auth-token": localStorage.getItem("token"),
        },
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.msg || "Delete failed ❌");
        return;
      }

      // alert("Dish removed! 🗑️");
      fetchMenu();
    } catch (err) {
      console.error(err);
      alert("Something went wrong ❌");
    }
  };

  useEffect(() => {
    fetchMenu();
    fetchOrders();
    const interval = setInterval(fetchOrders, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
        Restaurant Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded shadow border-l-4 border-orange-500">
          <h3 className="font-bold text-gray-500 uppercase text-xs">
            Pending Orders
          </h3>
          <p className="text-3xl font-bold text-orange-600">
            {orders.filter((o) => o.status === "Pending").length}
          </p>
        </div>
        <div className="bg-white p-6 rounded shadow border-l-4 border-green-500">
          <h3 className="font-bold text-gray-500 uppercase text-xs">
            Total Menu Items
          </h3>
          <p className="text-3xl font-bold text-green-600">
            {menuItems.length}
          </p>
        </div>
        <div className="bg-white p-6 rounded shadow border-l-4 border-blue-500">
          <h3 className="font-bold text-gray-500 uppercase text-xs">
            Total Earnings
          </h3>
          <p className="text-3xl font-bold text-blue-600">
            $
            {orders
              .filter((o) => o.status === "Delivered")
              .reduce((a, b) => a + b.totalAmount, 0)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Live Orders (Col-span 2) */}
        <div className="lg:col-span-2">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            Live Orders{" "}
            <span className="animate-pulse bg-red-500 h-2 w-2 rounded-full"></span>
          </h3>
          {orders.length === 0 ? (
            <div className="bg-white p-10 text-center rounded-lg border border-dashed border-gray-300">
              <p className="text-gray-400">No orders received yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-gray-400">
                        #{order._id.slice(-6)}
                      </span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                          order.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <h4 className="font-bold text-gray-800">
                      Customer: {order.customerId?.name}
                    </h4>
                    <p className="text-xs text-gray-500 mb-2">
                      📍 {order.address}
                    </p>
                    <ul className="text-sm bg-gray-50 p-2 rounded">
                      {order.items.map((it, idx) => (
                        <li key={idx} className="flex justify-between">
                          <span>
                            {it.name} x {it.quantity}
                          </span>
                          <span className="font-medium text-gray-400">
                            ${it.price * it.quantity}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col justify-between items-end">
                    <p className="text-lg font-bold text-green-600">
                      ${order.totalAmount}
                    </p>
                    <div className="flex gap-2">
                      {order.status === "Pending" && (
                        <button
                          onClick={() => updateStatus(order._id, "Preparing")}
                          className="bg-blue-600 text-white px-4 py-1.5 rounded text-xs font-bold hover:bg-blue-700"
                        >
                          Accept
                        </button>
                      )}
                      {order.status === "Preparing" && (
                        <button
                          onClick={() => updateStatus(order._id, "Delivered")}
                          className="bg-green-600 text-white px-4 py-1.5 rounded text-xs font-bold hover:bg-green-700"
                        >
                          Mark Delivered
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Right Side: Menu Management */}

        <div>
          <h3 className="text-xl font-bold mb-4">Menu Management</h3>
          <button
            onClick={() => setShowForm(!showForm)}
            className="w-full mb-4 bg-orange-500 text-white px-6 py-2 rounded shadow hover:bg-orange-600 transition font-bold"
          >
            {showForm ? "Close Form" : "+ Add Dish"}
          </button>
          {showForm && (
            <AddMenuForm
              onHide={() => setShowForm(false)}
              refreshMenu={fetchMenu}
            />
          )}
          <div className="bg-white rounded-lg shadow-sm border p-4 mt-4 max-h-125 overflow-y-auto">
            <h4 className="font-bold mb-3 text-sm border-b pb-2">Menu List</h4>

            {menuItems.map((item) => (
              <div
                key={item._id}
                className="flex gap-3 py-3 border-b last:border-0 items-center"
              >
                <img
                  src={`http://localhost:5000${item.image}`}
                  className="w-12 h-12 rounded object-cover"
                  alt=""
                />
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-700 leading-tight">
                    {item.name}
                  </p>

                  <p className="text-xs text-green-600 font-bold">
                    ${item.price}
                  </p>
                </div>
                <button
                  onClick={() => deleteDish(item._id)}
                  className="text-red-400 hover:text-red-600 transition p-2"
                >
                  🗑️
                </button>{" "}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- CUSTOMER PANEL ---
const CustomerPanel = () => {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [myOrders, setMyOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchCustomerData = async () => {
    try {
      const res1 = await fetch("http://localhost:5000/api/auth/restaurants");
      const data1 = await res1.json();
      setRestaurants(data1);

      const res2 = await fetch("http://localhost:5000/api/orders/my-orders", {
        headers: { "x-auth-token": localStorage.getItem("token") },
      });
      const data2 = await res2.json();
      if (res2.ok) setMyOrders(data2);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCustomerData();
    const interval = setInterval(fetchCustomerData, 5000); // Increased to 5s for better performance
    return () => clearInterval(interval);
  }, []);

  // Filtered list based on search
  const filteredRestaurants = restaurants.filter((res) =>
    res.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <p className="text-center mt-10">Loading Data...</p>;

  return (
    <div className="space-y-10">
      {/* 1. Search Bar */}
      <div className="max-w-xl mx-auto">
        <input
          type="text"
          placeholder="Search for restaurants or cuisines..."
          className="w-full p-4 rounded-full border shadow-sm focus:ring-2 focus:ring-orange-500 outline-none"
          value={searchTerm} // Controlled input
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* 2. Tracking Orders (Same as yours) */}
      {myOrders.filter((o) => o.status !== "Delivered").length > 0 && (
        <section>
          <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">Active Orders 🛵</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myOrders.filter((o) => o.status !== "Delivered").map((order) => (
                <div key={order._id} className="bg-white p-4 rounded-lg shadow-sm border-t-4 border-green-500">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold">{order.restaurantId?.name}</h4>
                      <p className="text-xs text-gray-400">ID: #{order._id.slice(-6)}</p>
                    </div>
                    <span className="bg-green-100 text-green-700 text-[10px] px-2 py-1 rounded-full font-bold uppercase animate-pulse">
                      {order.status}
                    </span>
                  </div>
                </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Available Restaurants (Using filteredRestaurants here) */}
      <section>
        {filteredRestaurants.length === 0 ? (
          <div className="text-center py-10 text-gray-400">No restaurants found matching your search.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((res) => (
              <div key={res._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="h-40 bg-orange-100 flex items-center justify-center text-5xl">🏪</div>
                <div className="p-4">
                  <h3 className="font-bold text-xl">{res.name}</h3>
                  <p className="text-gray-500 text-sm mb-4">📍 {res.address || "Location unavailable"}</p>
                  <button
                    onClick={() => navigate(`/restaurant/${res._id}`)}
                    className="w-full bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition"
                  >
                    View Menu
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Order History (Same as yours) */}
      {/* ... keeping your history table code here ... */}
    </div>
  );
};
// --- DELIVERY PANEL ---
const DeliveryPanel = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/orders/delivery-orders",
        {
          headers: { "x-auth-token": localStorage.getItem("token") },
        },
      );
      const data = await res.json();
      if (res.ok) {
        setTasks(data);
      }
      setLoading(false);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const updateDeliveryStatus = async (orderId, nextStatus) => {
    const res = await fetch(
      `http://localhost:5000/api/orders/update-status/${orderId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-auth-token": localStorage.getItem("token"),
        },
        body: JSON.stringify({ status: nextStatus }),
      },
    );
    if (res.ok) fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
    // Har 5 second baad check karega naye orders ke liye
    const interval = setInterval(fetchTasks, 1000);
    return () => clearInterval(interval);
  }, []);

  if (loading)
    return <p className="text-center mt-10">Checking for orders...</p>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-blue-600 border-b pb-2 flex items-center gap-2">
        Rider Dashboard 🏍️{" "}
        <span className="text-xs bg-blue-100 px-2 py-1 rounded text-blue-500 animate-pulse">
          Live
        </span>
      </h2>

      {tasks.length === 0 ? (
        <div className="bg-white p-10 text-center rounded-xl border border-dashed text-gray-400">
          There are no orders ready yet. As soon as the restaurant accepts your
          order, it will appear here! ☕
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tasks.map((order) => (
            <div
              key={order._id}
              className="bg-white p-5 rounded-xl shadow-md border-l-8 border-blue-500 hover:shadow-lg transition"
            >
              <div className="flex justify-between items-start mb-4">
                <h4 className="font-bold text-gray-700">
                  Order #{order._id.slice(-6)}
                </h4>
                <span
                  className={`text-[10px] px-2 py-1 rounded-full font-bold ${order.status === "Preparing" ? "bg-orange-100 text-orange-600" : "bg-blue-100 text-blue-600"}`}
                >
                  {order.status}
                </span>
              </div>

              <div className="space-y-3 text-sm border-b pb-4">
                <div className="flex items-start gap-2">
                  <span className="grayscale">🏪</span>
                  <div>
                    <p className="font-bold text-gray-600">Restaurant:</p>
                    <p>{order.restaurantId?.name}</p>
                    <p className="text-xs text-gray-400">
                      {order.restaurantId?.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="grayscale">📍</span>
                  <div>
                    <p className="font-bold text-gray-600">Customer Address:</p>
                    <p className="text-blue-600 underline text-xs cursor-pointer">
                      {order.address}
                    </p>
                  </div>
                </div>
              </div>

              {order.status === "Preparing" ? (
                <button
                  onClick={() =>
                    updateDeliveryStatus(order._id, "Out for Delivery")
                  }
                  className="w-full mt-4 bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition shadow-lg"
                >
                  🚀 Picked Up / Start Delivery
                </button>
              ) : (
                <button
                  onClick={() => updateDeliveryStatus(order._id, "Delivered")}
                  className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition shadow-lg"
                >
                  ✅ Mark as Delivered
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
// --- ADD MENU FORM ---
const AddMenuForm = ({ onHide, refreshMenu }) => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "Fast Food",
    description: "", // Initial state mein description mojood hai
  });
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    if (file) data.append("image", file);

    const res = await fetch("http://localhost:5000/api/menu/add", {
      method: "POST",
      headers: { "x-auth-token": localStorage.getItem("token") },
      body: data,
    });

    if (res.ok) {
      alert("Dish Added! 🍕");
      onHide();
      refreshMenu();
    } else {
      alert("Failed to add dish. Please check your inputs.");
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md border border-orange-100">
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Dish Name */}
        <input
          type="text"
          placeholder="Dish Name"
          required
          className="w-full border p-2 rounded text-sm focus:outline-orange-500"
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />

        {/* Price */}
        <input
          type="number"
          placeholder="Price"
          required
          className="w-full border p-2 rounded text-sm focus:outline-orange-500"
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
        />

        {/* Category */}
        <select
          className="w-full border p-2 rounded text-sm focus:outline-orange-500"
          onChange={(e) =>
            setFormData({ ...formData, category: e.target.value })
          }
        >
          <option value="Fast Food">Fast Food</option>
          <option value="Desi">Desi</option>
          <option value="Drinks">Drinks</option>
          <option value="Desserts">Desserts</option>
        </select>

        {/* Description Field (Jo Miss ho gayi thi) */}
        <textarea
          placeholder="Short description (e.g. Spicy grilled chicken with herbs...)"
          required
          className="w-full border p-2 rounded text-sm h-20 focus:outline-orange-500 resize-none"
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        ></textarea>

        {/* Image Upload */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] text-gray-400 font-bold uppercase ml-1">
            Dish Image
          </label>
          <input
            type="file"
            accept="image/*"
            required
            className="w-full border p-2 rounded text-xs"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded font-bold hover:bg-green-700 transition"
        >
          Save Dish
        </button>
      </form>
    </div>
  );
};
export default Dashboard;
