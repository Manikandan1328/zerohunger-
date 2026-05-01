import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import './DonateFood.css';

const CATEGORIES = ['cooked', 'raw', 'packaged', 'beverages', 'bakery', 'dairy', 'other'];

const DonateFood = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'cooked',
    quantity: '',
    servings: 1,
    expiryTime: '',
    location: '',
    isVegetarian: false,
    isVegan: false,
    allergens: '',
    image: '',
  });

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.quantity.trim()) newErrors.quantity = 'Quantity is required';
    if (!form.expiryTime) newErrors.expiryTime = 'Expiry time is required';
    if (!form.location.trim()) newErrors.location = 'Location is required';
    if (form.servings < 1) newErrors.servings = 'Servings must be at least 1';
    if (form.expiryTime && new Date(form.expiryTime) <= new Date()) {
      newErrors.expiryTime = 'Expiry time must be in the future';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const payload = {
        ...form,
        servings: parseInt(form.servings),
        allergens: form.allergens
          ? form.allergens.split(',').map((a) => a.trim()).filter(Boolean)
          : [],
      };

      await api.post('/food', payload);
      toast.success('🎉 Food donation listed successfully!');
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to add food donation';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  // Min datetime for expiry (now + 30 min)
  const minDateTime = new Date(Date.now() + 30 * 60 * 1000)
    .toISOString()
    .slice(0, 16);

  return (
    <div className="donate-page">
      <div className="page-header">
        <div className="container">
          <h1>🍽️ Donate Food</h1>
          <p>Share your surplus food with people who need it most.</p>
        </div>
      </div>

      <div className="container donate-container">
        <div className="donate-grid">
          {/* Form */}
          <div className="donate-form-card card">
            <h2>Food Donation Details</h2>
            <p className="form-intro">Fill in the details about the food you want to donate.</p>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Food Title *</label>
                  <input
                    type="text"
                    name="title"
                    className={`form-input ${errors.title ? 'error' : ''}`}
                    placeholder="e.g., Homemade Biryani, Fresh Vegetables"
                    value={form.title}
                    onChange={handleChange}
                  />
                  {errors.title && <span className="form-error">{errors.title}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select
                    name="category"
                    className="form-input"
                    value={form.category}
                    onChange={handleChange}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  className="form-input"
                  rows={3}
                  placeholder="Describe the food, ingredients, preparation method..."
                  value={form.description}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Quantity *</label>
                  <input
                    type="text"
                    name="quantity"
                    className={`form-input ${errors.quantity ? 'error' : ''}`}
                    placeholder="e.g., 5 kg, 10 boxes, 3 liters"
                    value={form.quantity}
                    onChange={handleChange}
                  />
                  {errors.quantity && <span className="form-error">{errors.quantity}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Servings (people)</label>
                  <input
                    type="number"
                    name="servings"
                    className={`form-input ${errors.servings ? 'error' : ''}`}
                    min={1}
                    value={form.servings}
                    onChange={handleChange}
                  />
                  {errors.servings && <span className="form-error">{errors.servings}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Expiry Date & Time *</label>
                  <input
                    type="datetime-local"
                    name="expiryTime"
                    className={`form-input ${errors.expiryTime ? 'error' : ''}`}
                    min={minDateTime}
                    value={form.expiryTime}
                    onChange={handleChange}
                  />
                  {errors.expiryTime && <span className="form-error">{errors.expiryTime}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Pickup Location *</label>
                  <input
                    type="text"
                    name="location"
                    className={`form-input ${errors.location ? 'error' : ''}`}
                    placeholder="e.g., Downtown, 5th Ave, Brooklyn"
                    value={form.location}
                    onChange={handleChange}
                  />
                  {errors.location && <span className="form-error">{errors.location}</span>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Image URL (optional)</label>
                <input
                  type="url"
                  name="image"
                  className="form-input"
                  placeholder="https://example.com/food-image.jpg"
                  value={form.image}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Allergens (comma-separated)</label>
                <input
                  type="text"
                  name="allergens"
                  className="form-input"
                  placeholder="e.g., nuts, gluten, dairy"
                  value={form.allergens}
                  onChange={handleChange}
                />
              </div>

              <div className="checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="isVegetarian"
                    checked={form.isVegetarian}
                    onChange={handleChange}
                  />
                  <span>🌿 Vegetarian</span>
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="isVegan"
                    checked={form.isVegan}
                    onChange={handleChange}
                  />
                  <span>🌱 Vegan</span>
                </label>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="btn-spinner"></span> Submitting...
                  </>
                ) : (
                  '🍽️ List Food Donation'
                )}
              </button>
            </form>
          </div>

          {/* Tips Sidebar */}
          <div className="donate-sidebar">
            <div className="tips-card card">
              <h3>📋 Donation Guidelines</h3>
              <ul>
                <li>✅ Food must be safe for consumption</li>
                <li>✅ Clearly label allergens</li>
                <li>✅ Set realistic expiry times</li>
                <li>✅ Be available for pickup coordination</li>
                <li>❌ No expired or spoiled food</li>
                <li>❌ No alcohol or tobacco products</li>
              </ul>
            </div>

            <div className="impact-card card">
              <h3>🌍 Your Impact</h3>
              <p>Every donation you make helps:</p>
              <div className="impact-items">
                <div className="impact-item">
                  <span>🍽️</span>
                  <span>Feed families in need</span>
                </div>
                <div className="impact-item">
                  <span>♻️</span>
                  <span>Reduce food waste</span>
                </div>
                <div className="impact-item">
                  <span>🌱</span>
                  <span>Help the environment</span>
                </div>
                <div className="impact-item">
                  <span>💚</span>
                  <span>Build community bonds</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonateFood;
