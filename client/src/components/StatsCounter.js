import React, { useState, useEffect, useRef } from 'react';
import './StatsCounter.css';

const useCountUp = (end, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start || end === 0) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, start]);

  return count;
};

const StatItem = ({ icon, value, label, suffix = '', color }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const count = useCountUp(value, 2000, visible);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="stat-item" ref={ref} style={{ '--stat-color': color }}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-value">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

const StatsCounter = ({ stats }) => {
  if (!stats) return null;

  const items = [
    { icon: '🍽️', value: stats.mealsSaved || 0, label: 'Meals Saved', suffix: '+', color: '#2d8a4e' },
    { icon: '🤝', value: stats.totalDonors || 0, label: 'Food Donors', suffix: '+', color: '#f97316' },
    { icon: '👨‍👩‍👧', value: stats.totalReceivers || 0, label: 'Families Helped', suffix: '+', color: '#3b82f6' },
    { icon: '🌍', value: stats.totalUsers || 0, label: 'Community Members', suffix: '+', color: '#8b5cf6' },
  ];

  return (
    <div className="stats-grid">
      {items.map((item, i) => (
        <StatItem key={i} {...item} />
      ))}
    </div>
  );
};

export default StatsCounter;
