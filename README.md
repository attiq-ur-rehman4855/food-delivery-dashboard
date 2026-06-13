
# 🍔 Food Delivery Service Dashboard  

A comprehensive **Full-Stack Food Delivery Web Application** built using the **MERN Stack** (MongoDB, Express.js, React, Node.js). This platform provides a multi-user ecosystem with dedicated, role-based dashboards for Customers, Restaurant Owners, and Delivery Riders to manage the entire food ordering and delivery workflow seamlessly.

---

## 🚀 Features

### 👤 Customer Panel
- **Browse Restaurants:** View all available restaurants and their details.
- **Live Search Filter:** Quickly find your favorite restaurants or specific food items/cuisines.
- **Cart Management:** Persistent shopping cart system to add, edit, and update items before checkout.
- **Order Tracking:** Track active orders and view complete order history.

### 🏪 Restaurant Panel
- **Menu Management:** Full CRUD operations to add new dishes, update prices, and delete items from the menu.
- **Order Processing:** View incoming customer orders and accept/update status to *Preparing*.

### 🏍️ Rider (Delivery) Dashboard
- **Active Deliveries:** Automatically fetches orders marked as *Preparing* that are ready for pickup.
- **Two-Step Delivery Workflow:** Riders can update the order status to *Out for Delivery* upon pickup and mark it as *Delivered* upon arrival.

---

## 🛠️ Tech Stack
- **Frontend:** React.js, Vite, Tailwind CSS, React Router Dom
- **Backend:** Node.js, Express.js, Mongoose (MongoDB ODM)
- **Database:** MongoDB Atlas (Cloud)

---

## 📂 Project Structure
```text
Food_Delivery_Service_Dashboard/
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/     # Business logic (Auth, Menu, Orders)
│   ├── middleware/      # JWT Authentication check
│   ├── models/          # Schemas (User, MenuItem, Order)
│   ├── routes/          # API Endpoints (authRoutes, menuRoutes, orderRoutes)
│   └── server.js        # Server entry point
└── frontend/
    ├── public/
    └── src/
        ├── components/  # Reusable UI (Sidebar, Navbar, etc.)
        ├── context/     # Global State Management (CartContext)
        ├── pages/       # Dashboard panels (CustomerPanel, RestaurantPanel, DeliveryPanel)
        ├── App.jsx
        └── main.jsx

```

---

## 💻 Installation & Setup

If you want to run this project locally, follow these steps:

### 1. Clone the repository

```bash
git clone [https://github.com/attiq-ur-rehman4855/Food_Delivery_Service_Dashboard.git](https://github.com/attiq-ur-rehman4855/Food_Delivery_Service_Dashboard.git)
cd "Task 2 Food Delivery Service Dashboard"

```

### 2. Setup Backend

```bash
cd backend
npm install

```

Create a `.env` file in the `backend/` folder and add your environment variables:

```env
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
JWT_SECRET=your_secret_key

```

Start backend server:

```bash
npm start

```

### 3. Setup Frontend

Open a new terminal, go to frontend folder:

```bash
cd ../frontend
npm install
npm run dev

```

---

## 👨‍💻 Author

* **Attiq Ur Rehman** - [GitHub Profile](https://github.com/attiq-ur-rehman4855)

```