import React, { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import FoodCard from '../components/FoodCard';
import './FindFood.css';

const CATEGORIES = ['all', 'cooked', 'raw', 'packaged', 'beverages', 'bakery', 'dairy', 'other'];

const FindFood = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', location: '', category: 'all' });
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  const fetchFoods = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 9 });
      if (filters.search) params.append('search', filters.search);
      if (filters.location) params.append('location', filters.location);
      if (filters.category !== 'all') params.append('category', filters.category);

      const res = await api.get(`/food?${params}`);
      setFoods(res.data.foods);
      setPagination({
        page: res.data.currentPage,
        pages: res.data.pages,
        total: res.data.total,
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(() => fetchFoods(1), 400);
    return () => clearTimeout(timer);
  }, [fetchFoods]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handlePageChange = (newPage) => {
    fetchFoods(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="find-food-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>Find Available Food</h1>
          <p>Browse food donations near you. Filter by location, category, or search by name.</p>
        </div>
      </div>

      <div className="container find-food-container">
        {/* Filters */}
        <div className="filters-bar">
          <div className="search-input-wrap">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search food items..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="form-input search-input"
            />
          </div>

          <div className="search-input-wrap">
            <span className="search-icon">📍</span>
            <input
              type="text"
              placeholder="Filter by location..."
              value={filters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
              className="form-input search-input"
            />
          </div>

          <div className="category-filters">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`category-btn ${filters.category === cat ? 'active' : ''}`}
                onClick={() => handleFilterChange('category', cat)}
              >
                {cat === 'all' ? '🍽️ All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        {!loading && (
          <div className="results-info">
            <span>
              {pagination.total > 0
                ? `Showing ${foods.length} of ${pagination.total} food items`
                : 'No food items found'}
            </span>
          </div>
        )}

        {/* Food Grid */}
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
          </div>
        ) : foods.length > 0 ? (
          <>
            <div className="grid-3">
              {foods.map((food) => (
                <FoodCard key={food._id} food={food} />
              ))}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="pagination">
                <button
                  className="btn btn-outline btn-sm"
                  disabled={pagination.page === 1}
                  onClick={() => handlePageChange(pagination.page - 1)}
                >
                  ← Previous
                </button>
                <div className="page-numbers">
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      className={`page-btn ${p === pagination.page ? 'active' : ''}`}
                      onClick={() => handlePageChange(p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <button
                  className="btn btn-outline btn-sm"
                  disabled={pagination.page === pagination.pages}
                  onClick={() => handlePageChange(pagination.page + 1)}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <span>🔍</span>
            <h3>No food items found</h3>
            <p>Try adjusting your filters or check back later for new donations.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FindFood;
