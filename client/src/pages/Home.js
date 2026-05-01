import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import StatsCounter from '../components/StatsCounter';
import FoodCard from '../components/FoodCard';
import './Home.css';

const Home = () => {
  const [stats, setStats] = useState(null);
  const [recentFood, setRecentFood] = useState([]);
  const [loadingFood, setLoadingFood] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, foodRes] = await Promise.all([
          api.get('/stats'),
          api.get('/food?limit=6'),
        ]);
        setStats(statsRes.data.stats);
        setRecentFood(foodRes.data.foods);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingFood(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-shape hero-shape-1"></div>
          <div className="hero-shape hero-shape-2"></div>
          <div className="hero-shape hero-shape-3"></div>
        </div>
        <div className="container hero-content">
          <div className="hero-text fade-in">
            <div className="hero-badge">
              <span>🎯</span> UN SDG #2 — Zero Hunger
            </div>
            <h1 className="hero-title">
              Share Food,<br />
              <span className="hero-highlight">Change Lives</span>
            </h1>
            <p className="hero-subtitle">
              Connect with your community to reduce food waste and fight hunger.
              Every meal shared is a life touched.
            </p>
            <div className="hero-actions">
              <Link to="/donate" className="btn btn-secondary btn-lg">
                🍽️ Donate Food
              </Link>
              <Link to="/find-food" className="btn btn-outline-white btn-lg">
                🔍 Find Food
              </Link>
            </div>
            <div className="hero-trust">
              <div className="trust-item">✅ Free to use</div>
              <div className="trust-item">✅ Verified donors</div>
              <div className="trust-item">✅ Safe & secure</div>
            </div>
          </div>
          <div className="hero-visual fade-in">
            <div className="hero-card-float">
              <div className="float-card float-card-1">
                <span>🍲</span>
                <div>
                  <strong>Hot Meal Available</strong>
                  <small>2 km away · 4 servings</small>
                </div>
              </div>
              <div className="float-card float-card-2">
                <span>✅</span>
                <div>
                  <strong>Request Accepted!</strong>
                  <small>Pickup in 30 mins</small>
                </div>
              </div>
              <div className="hero-emoji-grid">
                {['🍎', '🥦', '🍞', '🥛', '🍲', '🥗', '🍱', '🥕', '🍊'].map((e, i) => (
                  <span key={i} className="emoji-item" style={{ animationDelay: `${i * 0.1}s` }}>{e}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#f9fafb" />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section stats-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Our Impact So Far</h2>
            <p className="section-subtitle">
              Real numbers, real change. See how our community is fighting hunger together.
            </p>
          </div>
          <StatsCounter stats={stats} />
        </div>
      </section>

      {/* How It Works */}
      <section className="section how-it-works">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">
              Three simple steps to make a difference in someone's life today.
            </p>
          </div>
          <div className="steps-grid">
            {[
              {
                step: '01',
                icon: '📝',
                title: 'Register & Join',
                desc: 'Create a free account as a donor, receiver, or volunteer in under 2 minutes.',
                color: '#2d8a4e',
              },
              {
                step: '02',
                icon: '🍽️',
                title: 'List or Find Food',
                desc: 'Donors list available food. Receivers browse and request what they need.',
                color: '#f97316',
              },
              {
                step: '03',
                icon: '🤝',
                title: 'Connect & Share',
                desc: 'Coordinate pickup, share the meal, and make a real difference.',
                color: '#3b82f6',
              },
            ].map((item, i) => (
              <div className="step-card" key={i} style={{ '--step-color': item.color }}>
                <div className="step-number">{item.step}</div>
                <div className="step-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Food Listings */}
      <section className="section recent-food">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Available Food Near You</h2>
              <p className="section-subtitle" style={{ margin: 0 }}>
                Fresh donations waiting to be claimed right now.
              </p>
            </div>
            <Link to="/find-food" className="btn btn-outline">
              View All →
            </Link>
          </div>

          {loadingFood ? (
            <div className="loading-container">
              <div className="spinner"></div>
            </div>
          ) : recentFood.length > 0 ? (
            <div className="grid-3">
              {recentFood.map((food) => (
                <FoodCard key={food._id} food={food} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span>🍽️</span>
              <h3>No food available yet</h3>
              <p>Be the first to donate food in your community!</p>
              <Link to="/donate" className="btn btn-primary">Donate Now</Link>
            </div>
          )}
        </div>
      </section>

      {/* Why Join */}
      <section className="section why-join">
        <div className="container">
          <div className="why-join-grid">
            <div className="why-join-text">
              <h2>Why Join ZeroHunger?</h2>
              <p>
                We're building a world where no food goes to waste and no person goes hungry.
                Our platform makes it easy to connect, share, and make a real impact.
              </p>
              <div className="why-features">
                {[
                  { icon: '🔒', text: 'Safe & verified community' },
                  { icon: '📱', text: 'Easy to use on any device' },
                  { icon: '⚡', text: 'Real-time notifications' },
                  { icon: '🌍', text: 'Growing global network' },
                  { icon: '📊', text: 'Track your impact' },
                  { icon: '💚', text: '100% free forever' },
                ].map((f, i) => (
                  <div className="why-feature" key={i}>
                    <span>{f.icon}</span>
                    <span>{f.text}</span>
                  </div>
                ))}
              </div>
              <Link to="/register" className="btn btn-primary btn-lg">
                Join Our Community
              </Link>
            </div>
            <div className="why-join-visual">
              <div className="testimonial-cards">
                {[
                  {
                    quote: "ZeroHunger helped me feed my family during a tough time. I'm forever grateful.",
                    name: 'Sarah M.',
                    role: 'Food Receiver',
                    avatar: 'S',
                  },
                  {
                    quote: "I donate leftover food from my restaurant every week. It feels amazing to help!",
                    name: 'Chef Ahmed',
                    role: 'Food Donor',
                    avatar: 'A',
                  },
                ].map((t, i) => (
                  <div className="testimonial-card" key={i}>
                    <p>"{t.quote}"</p>
                    <div className="testimonial-author">
                      <div className="testimonial-avatar">{t.avatar}</div>
                      <div>
                        <strong>{t.name}</strong>
                        <small>{t.role}</small>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Make a Difference?</h2>
            <p>Join thousands of people fighting hunger in their communities.</p>
            <div className="cta-actions">
              <Link to="/register" className="btn btn-white btn-lg">
                Get Started Free
              </Link>
              <Link to="/about" className="btn btn-outline-white btn-lg">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
