import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { format, isPast } from 'date-fns';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './FoodDetail.css';

const categoryIcons = {
  cooked: '🍲', raw: '🥦', packaged: '📦',
  beverages: '🥤', bakery: '🍞', dairy: '🥛', other: '🍽️',
};

const FoodDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requesting, setRequesting] = useState(false);
  const [message, setMessage] = useState('');
  const [showRequestForm, setShowRequestForm] = useState(false);

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const res = await api.get(`/food/${id}`);
        setFood(res.data.food);
      } catch (err) {
        toast.error('Food item not found');
        navigate('/find-food');
      } finally {
        setLoading(false);
      }
    };
    fetchFood();
  }, [id, navigate]);

  const handleRequest = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.info('Please login to request food');
      navigate('/login');
      return;
    }
    setRequesting(true);
    try {
      await api.post('/request', { foodId: food._id, message });
      toast.success('Food request submitted successfully!');
      setShowRequestForm(false);
      setFood((prev) => ({ ...prev, status: 'requested' }));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit request');
    } finally {
      setRequesting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this donation?')) return;
    try {
      await api.delete(`/food/${food._id}`);
      toast.success('Food item deleted');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete');
    }
  };

  if (loading) {
    return (
      <div className="loading-container" style={{ minHeight: '100vh', paddingTop: '80px' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!food) return null;

  const isExpired = isPast(new Date(food.expiryTime));
  const isOwner = user && food.donorId?._id === user._id;
  const canRequest = user && !isOwner && food.status === 'available' && !isExpired;

  return (
    <div className="food-detail-page">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / <Link to="/find-food">Find Food</Link> / <span>{food.title}</span>
        </div>

        <div className="food-detail-grid">
          {/* Image */}
          <div className="food-detail-image">
            {food.image ? (
              <img src={food.image} alt={food.title} />
            ) : (
              <div className="food-detail-placeholder">
                <span>{categoryIcons[food.category] || '🍽️'}</span>
              </div>
            )}
            <div className="food-detail-badges">
              <span className={`badge ${food.status === 'available' ? 'badge-success' : food.status === 'expired' ? 'badge-danger' : 'badge-warning'}`}>
                {food.status}
              </span>
              {food.isVegetarian && <span className="badge badge-success">🌿 Vegetarian</span>}
              {food.isVegan && <span className="badge badge-success">🌱 Vegan</span>}
            </div>
          </div>

          {/* Details */}
          <div className="food-detail-info">
            <div className="food-detail-category">
              <span>{categoryIcons[food.category]}</span>
              <span>{food.category}</span>
            </div>

            <h1 className="food-detail-title">{food.title}</h1>

            {food.description && (
              <p className="food-detail-desc">{food.description}</p>
            )}

            <div className="food-detail-meta-grid">
              <div className="detail-meta-item">
                <span className="meta-icon">📦</span>
                <div>
                  <small>Quantity</small>
                  <strong>{food.quantity}</strong>
                </div>
              </div>
              <div className="detail-meta-item">
                <span className="meta-icon">🍽️</span>
                <div>
                  <small>Servings</small>
                  <strong>{food.servings} people</strong>
                </div>
              </div>
              <div className="detail-meta-item">
                <span className="meta-icon">📍</span>
                <div>
                  <small>Location</small>
                  <strong>{food.location}</strong>
                </div>
              </div>
              <div className={`detail-meta-item ${isExpired ? 'expired' : ''}`}>
                <span className="meta-icon">⏰</span>
                <div>
                  <small>Expires</small>
                  <strong>{format(new Date(food.expiryTime), 'PPp')}</strong>
                </div>
              </div>
            </div>

            {/* Donor Info */}
            {food.donorId && (
              <div className="donor-card">
                <div className="donor-avatar">{food.donorId.name?.charAt(0).toUpperCase()}</div>
                <div>
                  <strong>{food.donorId.name}</strong>
                  <small>Food Donor · {food.donorId.location || 'Location not specified'}</small>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="food-detail-actions">
              {canRequest && !showRequestForm && (
                <button
                  className="btn btn-primary btn-lg"
                  onClick={() => setShowRequestForm(true)}
                >
                  🙏 Request This Food
                </button>
              )}

              {isOwner && (
                <button className="btn btn-danger" onClick={handleDelete}>
                  🗑️ Delete Donation
                </button>
              )}

              {!user && food.status === 'available' && (
                <Link to="/login" className="btn btn-primary btn-lg">
                  Login to Request
                </Link>
              )}

              {isExpired && (
                <div className="expired-notice">
                  ⚠️ This food item has expired and is no longer available.
                </div>
              )}

              {food.status === 'claimed' && (
                <div className="claimed-notice">
                  ✅ This food has already been claimed.
                </div>
              )}
            </div>

            {/* Request Form */}
            {showRequestForm && (
              <form className="request-form" onSubmit={handleRequest}>
                <h3>Send Request</h3>
                <div className="form-group">
                  <label className="form-label">Message to Donor (optional)</label>
                  <textarea
                    className="form-input"
                    rows={3}
                    placeholder="Introduce yourself and explain your need..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
                <div className="request-form-actions">
                  <button type="submit" className="btn btn-primary" disabled={requesting}>
                    {requesting ? 'Sending...' : '✅ Submit Request'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setShowRequestForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetail;
