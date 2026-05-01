import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import './Volunteer.css';

const roles = [
  { icon: '🚗', title: 'Food Delivery Driver', desc: 'Pick up and deliver food donations to those in need.', commitment: '4-8 hrs/week' },
  { icon: '📦', title: 'Food Sorter', desc: 'Help sort and package food at our distribution centers.', commitment: '3-5 hrs/week' },
  { icon: '💻', title: 'Tech Volunteer', desc: 'Help improve our platform and digital tools.', commitment: 'Flexible' },
  { icon: '📢', title: 'Community Outreach', desc: 'Spread awareness and recruit donors in your area.', commitment: '2-4 hrs/week' },
  { icon: '🍳', title: 'Community Kitchen', desc: 'Help prepare meals from donated ingredients.', commitment: '5-10 hrs/week' },
  { icon: '📊', title: 'Data & Analytics', desc: 'Help us measure and improve our impact.', commitment: 'Flexible' },
];

const Volunteer = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.role) {
      toast.error('Please fill in all required fields');
      return;
    }
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1000));
    toast.success('🎉 Thank you for volunteering! We\'ll be in touch soon.');
    setForm({ name: '', email: '', phone: '', role: '', message: '' });
    setLoading(false);
  };

  return (
    <div className="volunteer-page">
      <div className="page-header">
        <div className="container">
          <h1>🤝 Volunteer With Us</h1>
          <p>Make a real difference in your community. Every hour you give helps feed a family.</p>
        </div>
      </div>

      <div className="container">
        {/* Why Volunteer */}
        <section className="section">
          <div className="volunteer-why">
            <div className="why-text">
              <h2>Why Volunteer?</h2>
              <p>
                Volunteering with ZeroHunger is more than just giving time — it's about
                being part of a movement that's changing lives. Our volunteers are the
                backbone of our mission.
              </p>
              <div className="why-benefits">
                {[
                  { icon: '🌟', text: 'Make a tangible impact in your community' },
                  { icon: '🤝', text: 'Meet like-minded, compassionate people' },
                  { icon: '📚', text: 'Gain valuable skills and experience' },
                  { icon: '🏆', text: 'Receive recognition and certificates' },
                  { icon: '💚', text: 'Feel good about giving back' },
                  { icon: '🌍', text: 'Be part of a global movement' },
                ].map((b, i) => (
                  <div className="benefit-item" key={i}>
                    <span>{b.icon}</span>
                    <span>{b.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="volunteer-stats">
              {[
                { value: '500+', label: 'Active Volunteers' },
                { value: '10K+', label: 'Hours Donated' },
                { value: '50+', label: 'Cities Covered' },
                { value: '95%', label: 'Satisfaction Rate' },
              ].map((s, i) => (
                <div className="vol-stat" key={i}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Volunteer Roles */}
        <section className="section">
          <h2 className="section-title">Volunteer Roles</h2>
          <p className="section-subtitle" style={{ textAlign: 'left', margin: '0 0 2rem' }}>
            Find the role that fits your skills and schedule.
          </p>
          <div className="roles-grid">
            {roles.map((role, i) => (
              <div className="role-card card" key={i}>
                <span className="role-icon">{role.icon}</span>
                <h3>{role.title}</h3>
                <p>{role.desc}</p>
                <div className="role-commitment">
                  <span>⏰</span> {role.commitment}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sign Up Form */}
        <section className="section">
          <div className="volunteer-form-container">
            <div className="volunteer-form-header">
              <h2>Ready to Volunteer?</h2>
              <p>Fill out the form below and we'll match you with the perfect opportunity.</p>
            </div>
            <form className="volunteer-form card" onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    className="form-input"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-input"
                    placeholder="+1 (555) 000-0000"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Preferred Role *</label>
                  <select
                    name="role"
                    className="form-input"
                    value={form.role}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a role...</option>
                    {roles.map((r) => (
                      <option key={r.title} value={r.title}>{r.title}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Why do you want to volunteer?</label>
                <textarea
                  name="message"
                  className="form-input"
                  rows={4}
                  placeholder="Tell us about yourself and your motivation..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                {loading ? 'Submitting...' : '🤝 Apply to Volunteer'}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Volunteer;
