import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css'; // make sure this file exists

const API = 'http://localhost:5000/api/food';

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchItems(); }, []);

  async function fetchItems() {
    setLoading(true);
    try {
      const res = await axios.get(API);
      setItems(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch items');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!form.name || !form.price) return alert('Name and price required');
    try {
      const payload = { ...form, price: Number(form.price) };
      const res = await axios.post(API, payload);
      setItems(prev => [res.data, ...prev]);
      setForm({ name: '', description: '', price: '' });
    } catch (err) {
      console.error(err);
      alert('Failed to add item');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this item?')) return;
    try {
      await axios.delete(`${API}/${id}`);
      setItems(prev => prev.filter(it => it._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete');
    }
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1>🍴 FoodExpress Admin Dashboard</h1>
        <p>Manage your food items — add, view, and delete easily.</p>
      </header>

      <section className="form-section">
        <h2>Add Food Item</h2>
        <form onSubmit={handleAdd} className="food-form">
          <input
            type="text"
            placeholder="Food Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="Description"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
          />
          <input
            type="number"
            placeholder="Price (₹)"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })}
          />
          <button type="submit" className="add-btn">➕ Add Item</button>
        </form>
      </section>

      <section className="menu-section">
        <h2>Available Menu Items</h2>
        {loading && <p className="loading">Loading menu...</p>}
        {!loading && items.length === 0 && <p className="empty">No food items added yet.</p>}

        <div className="menu-list">
          {items.map(item => (
            <div key={item._id} className="menu-card">
              <div className="menu-info">
                <h3>{item.name}</h3>
                <p className="desc">{item.description}</p>
                <p className="price">₹{item.price}</p>
              </div>
              <button className="delete-btn" onClick={() => handleDelete(item._id)}>🗑 Delete</button>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        © 2025 FoodExpress — Online Food Delivery Admin
      </footer>
    </div>
  );
}
