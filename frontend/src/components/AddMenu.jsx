import { useState } from "react";






export const AddMenu = () => {
  const [file, setFile] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: '', category: '', description: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(); // Files bhejne ke liye FormData zaroori hy
    data.append('name', formData.name);
    data.append('price', formData.price);
    data.append('category', formData.category);
    data.append('description', formData.description);
    data.append('image', file);

    const res = await fetch('http://localhost:5000/api/menu/add', {
      method: 'POST',
      headers: { 'x-auth-token': localStorage.getItem('token') }, // Auth token lazmi hy
      body: data
    });

    if (res.ok) alert("Item Added!");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 shadow rounded-lg max-w-lg mt-4">
      <h3 className="text-xl font-bold mb-4">Add New Dish</h3>
      <input type="text" placeholder="Dish Name" className="w-full border p-2 mb-2" onChange={e => setFormData({...formData, name: e.target.value})} />
      <input type="number" placeholder="Price" className="w-full border p-2 mb-2" onChange={e => setFormData({...formData, price: e.target.value})} />
      <input type="file" className="mb-2" onChange={e => setFile(e.target.files[0])} />
      <button className="bg-green-500 text-white px-4 py-2 rounded">Upload Dish</button>
    </form>
  );
};