import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [myDonations, setMyDonations] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const promises = [api.get('/users/dashboard')];
      if (user?.role === 'donor') {
        promises.push(api.get('/food/my/donations'));
        promises.push(api.get('/request/incoming'));
      } else if (user?.role === 'receiver') {
        promises.push(api.get('/request/my'));
      }

      const results = await Promise.all(promises);
      setStats(results[0].data.stats);

      if (user?.role === 'donor') {
        setMyDonations(results[1]?.data?.foods || []);
        setIncomingRequests(results[2]?.data?.requests || []);
      } else if (user?.role === 'receiver') {
        setMyRequests(results[1]?.data?.requests || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptRequest = async (requestId) => {
    try {
      await api.put(`/request/${requestId}/accept`);
      toast.success('Request accepted!');
      fetchDashboardData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to accept request');
    }
  };

  const handleRejectRequest = async (requestId) => {
    try {
      await api.put(`/request/${requestId}/reject`);
      toast.info('Request rejected');
      fetchDashboardData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to reject request');
    }
  };

  const handleDeleteDonation = async (foodId) => {
    if (!window.confirm('Delete this donation?')) return;
    try {
      await api.delete(`/food/${foodId}`);
      toast.success('Donation deleted');
      fetchDashboardData();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const statusBadge = (status) => {
    const map = {
      available: 'badge-success',
      requested: 'badge-warning',
      claimed: 'badge-info',
      expired: 'badge-danger',
      pending: 'badge-warning',
      accepted: 'badge-success',
      rejected: 'badge-danger',
      completed: 'badge-info',
    };
    return `badge ${map[status] || 'badge-gray'}`;
  };

  if (loading) {
    return (
      <div className="loading-container" style={{ minHeight: '100vh', paddingTop: '80px' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div className="container">
          <div className="dashboard-welcome">
            <div className="welcome-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
            <div>
              <h1>Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
              <p>
                <span className={`badge ${user?.role === 'donor' ? 'badge-success' : user?.role === 'receiver' ? 'badge-info' : 'badge-warning'}`}>
                  {user?.role}
                </span>
                <span style={{ marginLeft: '0.5rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>
                  Member since {format(new Date(user?.createdAt || Date.now()), 'MMMM yyyy')}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container dashboard-container">
        {/* Stats Cards */}
        {stats && (
          <div className="dashboard-stats">
            {user?.role === 'donor' && (
              <>
                <div className="dash-stat-card">
                  <span className="dash-stat-icon">🍽️</span>
                  <div>
                    <strong>{stats.totalDonations || 0}</strong>
                    <small>Total Donations</small>
                  </div>
                </div>
                <div className="dash-stat-card">
                  <span className="dash-stat-icon">✅</span>
                  <div>
                    <strong>{stats.activeDonations || 0}</strong>
                    <small>Active Listings</small>
                  </div>
                </div>
                <div className="dash-stat-card">
                  <span className="dash-stat-icon">🤝</span>
                  <div>
                    <strong>{stats.claimedDonations || 0}</strong>
                    <small>Meals Shared</small>
                  </div>
                </div>
                <div className="dash-stat-card">
                  <span className="dash-stat-icon">🔔</span>
                  <div>
                    <strong>{stats.pendingRequests || 0}</strong>
                    <small>Pending Requests</small>
                  </div>
                </div>
              </>
            )}
            {user?.role === 'receiver' && (
              <>
                <div className="dash-stat-card">
                  <span className="dash-stat-icon">📋</span>
                  <div>
                    <strong>{stats.totalRequests || 0}</strong>
                    <small>Total Requests</small>
                  </div>
                </div>
                <div className="dash-stat-card">
                  <span className="dash-stat-icon">✅</span>
                  <div>
                    <strong>{stats.acceptedRequests || 0}</strong>
                    <small>Accepted</small>
                  </div>
                </div>
                <div className="dash-stat-card">
                  <span className="dash-stat-icon">⏳</span>
                  <div>
                    <strong>{stats.pendingRequests || 0}</strong>
                    <small>Pending</small>
                  </div>
                </div>
              </>
            )}
            {user?.role === 'volunteer' && (
              <div className="dash-stat-card">
                <span className="dash-stat-icon">🍽️</span>
                <div>
                  <strong>{stats.availableFood || 0}</strong>
                  <small>Available Food Items</small>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Quick Actions */}
        <div className="quick-actions">
          {user?.role === 'donor' && (
            <Link to="/donate" className="btn btn-primary">
              + Add New Donation
            </Link>
          )}
          <Link to="/find-food" className="btn btn-outline">
            Browse Food
          </Link>
        </div>

        {/* Tabs */}
        <div className="dashboard-tabs">
          <button
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          {user?.role === 'donor' && (
            <>
              <button
                className={`tab-btn ${activeTab === 'donations' ? 'active' : ''}`}
                onClick={() => setActiveTab('donations')}
              >
                My Donations ({myDonations.length})
              </button>
              <button
                className={`tab-btn ${activeTab === 'requests' ? 'active' : ''}`}
                onClick={() => setActiveTab('requests')}
              >
                Incoming Requests ({incomingRequests.filter(r => r.status === 'pending').length})
              </button>
            </>
          )}
          {user?.role === 'receiver' && (
            <button
              className={`tab-btn ${activeTab === 'my-requests' ? 'active' : ''}`}
              onClick={() => setActiveTab('my-requests')}
            >
              My Requests ({myRequests.length})
            </button>
          )}
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'overview' && (
            <div className="overview-grid">
              <div className="overview-card card">
                <h3>Your Profile</h3>
                <div className="profile-info">
                  <div className="profile-row">
                    <span>👤 Name</span>
                    <strong>{user?.name}</strong>
                  </div>
                  <div className="profile-row">
                    <span>📧 Email</span>
                    <strong>{user?.email}</strong>
                  </div>
                  <div className="profile-row">
                    <span>🎭 Role</span>
                    <strong className="capitalize">{user?.role}</strong>
                  </div>
                  <div className="profile-row">
                    <span>📍 Location</span>
                    <strong>{user?.location || 'Not set'}</strong>
                  </div>
                  <div className="profile-row">
                    <span>📞 Phone</span>
                    <strong>{user?.phone || 'Not set'}</strong>
                  </div>
                </div>
              </div>

              <div className="overview-card card">
                <h3>Quick Links</h3>
                <div className="quick-links">
                  <Link to="/find-food" className="quick-link">
                    <span>🔍</span> Browse Available Food
                  </Link>
                  {user?.role === 'donor' && (
                    <Link to="/donate" className="quick-link">
                      <span>🍽️</span> Add New Donation
                    </Link>
                  )}
                  <Link to="/about" className="quick-link">
                    <span>ℹ️</span> About ZeroHunger
                  </Link>
                  <Link to="/contact" className="quick-link">
                    <span>📞</span> Contact Support
                  </Link>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'donations' && user?.role === 'donor' && (
            <div className="table-container card">
              <h3>My Food Donations</h3>
              {myDonations.length === 0 ? (
                <div className="empty-table">
                  <span>🍽️</span>
                  <p>No donations yet. <Link to="/donate">Add your first donation!</Link></p>
                </div>
              ) : (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Food Item</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Expires</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myDonations.map((food) => (
                      <tr key={food._id}>
                        <td><strong>{food.title}</strong></td>
                        <td className="capitalize">{food.category}</td>
                        <td>{food.location}</td>
                        <td>{format(new Date(food.expiryTime), 'MMM d, h:mm a')}</td>
                        <td><span className={statusBadge(food.status)}>{food.status}</span></td>
                        <td>
                          <div className="table-actions">
                            <Link to={`/food/${food._id}`} className="btn btn-outline btn-sm">
                              View
                            </Link>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDeleteDonation(food._id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {activeTab === 'requests' && user?.role === 'donor' && (
            <div className="table-container card">
              <h3>Incoming Food Requests</h3>
              {incomingRequests.length === 0 ? (
                <div className="empty-table">
                  <span>📋</span>
                  <p>No requests yet.</p>
                </div>
              ) : (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Food Item</th>
                      <th>Requester</th>
                      <th>Message</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {incomingRequests.map((req) => (
                      <tr key={req._id}>
                        <td><strong>{req.foodId?.title}</strong></td>
                        <td>
                          <div>
                            <strong>{req.receiverId?.name}</strong>
                            <small style={{ display: 'block', color: 'var(--gray-500)' }}>
                              {req.receiverId?.phone}
                            </small>
                          </div>
                        </td>
                        <td>{req.message || '—'}</td>
                        <td>{format(new Date(req.createdAt), 'MMM d')}</td>
                        <td><span className={statusBadge(req.status)}>{req.status}</span></td>
                        <td>
                          {req.status === 'pending' && (
                            <div className="table-actions">
                              <button
                                className="btn btn-primary btn-sm"
                                onClick={() => handleAcceptRequest(req._id)}
                              >
                                Accept
                              </button>
                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() => handleRejectRequest(req._id)}
                              >
                                Reject
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {activeTab === 'my-requests' && user?.role === 'receiver' && (
            <div className="table-container card">
              <h3>My Food Requests</h3>
              {myRequests.length === 0 ? (
                <div className="empty-table">
                  <span>🙏</span>
                  <p>No requests yet. <Link to="/find-food">Find food near you!</Link></p>
                </div>
              ) : (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Food Item</th>
                      <th>Donor</th>
                      <th>Location</th>
                      <th>Requested</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myRequests.map((req) => (
                      <tr key={req._id}>
                        <td>
                          <Link to={`/food/${req.foodId?._id}`} style={{ color: 'var(--primary)' }}>
                            <strong>{req.foodId?.title}</strong>
                          </Link>
                        </td>
                        <td>
                          <div>
                            <strong>{req.donorId?.name}</strong>
                            <small style={{ display: 'block', color: 'var(--gray-500)' }}>
                              {req.donorId?.phone}
                            </small>
                          </div>
                        </td>
                        <td>{req.foodId?.location}</td>
                        <td>{format(new Date(req.createdAt), 'MMM d')}</td>
                        <td><span className={statusBadge(req.status)}>{req.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
