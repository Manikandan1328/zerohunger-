import React from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow, isPast } from 'date-fns';
import './FoodCard.css';

const categoryIcons = {
  cooked: '🍲',
  raw: '🥦',
  packaged: '📦',
  beverages: '🥤',
  bakery: '🍞',
  dairy: '🥛',
  other: '🍽️',
};

const statusColors = {
  available: 'badge-success',
  requested: 'badge-warning',
  claimed: 'badge-info',
  expired: 'badge-danger',
};

const FoodCard = ({ food }) => {
  const isExpired = isPast(new Date(food.expiryTime));
  const expiryText = isExpired
    ? 'Expired'
    : `Expires ${formatDistanceToNow(new Date(food.expiryTime), { addSuffix: true })}`;

  return (
    <div className="food-card card">
      <div className="food-card-image">
        {food.image ? (
          <img src={food.image} alt={food.title} />
        ) : (
          <div className="food-card-placeholder">
            <span>{categoryIcons[food.category] || '🍽️'}</span>
          </div>
        )}
        <span className={`badge ${statusColors[food.status] || 'badge-gray'} food-status-badge`}>
          {food.status}
        </span>
        {food.isVegetarian && (
          <span className="veg-badge" title="Vegetarian">🌿</span>
        )}
      </div>

      <div className="food-card-body">
        <div className="food-card-category">
          <span>{categoryIcons[food.category] || '🍽️'}</span>
          <span>{food.category}</span>
        </div>

        <h3 className="food-card-title">{food.title}</h3>

        {food.description && (
          <p className="food-card-desc">{food.description}</p>
        )}

        <div className="food-card-meta">
          <div className="meta-item">
            <span>📦</span>
            <span>{food.quantity}</span>
          </div>
          <div className="meta-item">
            <span>📍</span>
            <span>{food.location}</span>
          </div>
          <div className={`meta-item ${isExpired ? 'expired' : ''}`}>
            <span>⏰</span>
            <span>{expiryText}</span>
          </div>
          {food.donorId && (
            <div className="meta-item">
              <span>👤</span>
              <span>{food.donorId.name}</span>
            </div>
          )}
        </div>

        <Link to={`/food/${food._id}`} className="btn btn-primary btn-sm food-card-btn">
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default FoodCard;
