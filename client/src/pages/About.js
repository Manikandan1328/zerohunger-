import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const teamMembers = [
  { name: 'Sarah Johnson', role: 'Founder & CEO', emoji: '👩‍💼', bio: 'Passionate about ending food insecurity through technology.' },
  { name: 'Ahmed Hassan', role: 'Head of Operations', emoji: '👨‍💻', bio: 'Coordinates food distribution across 50+ cities.' },
  { name: 'Maria Garcia', role: 'Community Manager', emoji: '👩‍🤝‍👩', bio: 'Builds bridges between donors and those in need.' },
  { name: 'James Lee', role: 'Tech Lead', emoji: '👨‍🔬', bio: 'Builds the platform that powers our mission.' },
];

const values = [
  { icon: '💚', title: 'Compassion', desc: 'We believe every person deserves access to nutritious food.' },
  { icon: '🤝', title: 'Community', desc: 'Together we are stronger. We build bridges, not walls.' },
  { icon: '🌱', title: 'Sustainability', desc: 'Reducing food waste while feeding people is a win-win.' },
  { icon: '🔒', title: 'Trust', desc: 'Safety and transparency are at the core of everything we do.' },
  { icon: '⚡', title: 'Impact', desc: 'We measure success by meals shared and lives changed.' },
  { icon: '🌍', title: 'Inclusion', desc: 'Everyone is welcome — regardless of background or status.' },
];

const About = () => {
  return (
    <div className="about-page">
      {/* Hero */}
      <div className="about-hero">
        <div className="container">
          <div className="about-hero-badge">🌱 Our Story</div>
          <h1>Fighting Hunger,<br />One Meal at a Time</h1>
          <p>
            ZeroHunger was born from a simple belief: no food should go to waste while
            people go hungry. We're a community-driven platform connecting surplus food
            with those who need it most.
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>
                We're on a mission to eliminate food insecurity by creating a seamless
                connection between food donors and people in need. Every day, millions of
                pounds of food are wasted while millions of people go hungry.
              </p>
              <p>
                ZeroHunger bridges this gap through technology, community, and compassion.
                We make it easy for restaurants, households, and businesses to donate
                surplus food, and for families and individuals to find the help they need.
              </p>
              <div className="mission-stats">
                <div className="mission-stat">
                  <strong>1.3B</strong>
                  <span>Tons of food wasted globally each year</span>
                </div>
                <div className="mission-stat">
                  <strong>828M</strong>
                  <span>People go to bed hungry every night</span>
                </div>
              </div>
            </div>
            <div className="mission-visual">
              <div className="mission-card">
                <div className="mission-icon">🎯</div>
                <h3>Our Goal</h3>
                <p>Connect 1 million food donors with 5 million people in need by 2026.</p>
              </div>
              <div className="mission-card mission-card-2">
                <div className="mission-icon">🌍</div>
                <h3>Our Reach</h3>
                <p>Operating in 50+ cities across 10 countries and growing every day.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section values-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle">The principles that guide everything we do.</p>
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div className="value-card" key={i}>
                <span className="value-icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section team-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">Dedicated people working to end hunger.</p>
          </div>
          <div className="team-grid">
            {teamMembers.map((member, i) => (
              <div className="team-card card" key={i}>
                <div className="team-avatar">{member.emoji}</div>
                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <p>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container">
          <h2>Ready to Join Our Mission?</h2>
          <p>Whether you want to donate food, find food, or volunteer — there's a place for you here.</p>
          <div className="about-cta-actions">
            <Link to="/register" className="btn btn-white btn-lg">Get Started</Link>
            <Link to="/contact" className="btn btn-outline-white btn-lg">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
