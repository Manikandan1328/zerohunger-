import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span>🌱</span> Zero<span>Hunger</span>
            </Link>
            <p>
              Connecting food donors with people in need. Together, we can eliminate
              hunger one meal at a time.
            </p>
            <div className="social-links">
              <a href="#!" aria-label="Facebook">📘</a>
              <a href="#!" aria-label="Twitter">🐦</a>
              <a href="#!" aria-label="Instagram">📸</a>
              <a href="#!" aria-label="LinkedIn">💼</a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/find-food">Find Food</Link></li>
              <li><Link to="/donate">Donate Food</Link></li>
              <li><Link to="/volunteer">Volunteer</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Support</h4>
            <ul>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><a href="#!">FAQ</a></li>
              <li><a href="#!">Privacy Policy</a></li>
              <li><a href="#!">Terms of Service</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact</h4>
            <ul>
              <li>📧 info@zerohunger.org</li>
              <li>📞 +1 (800) 555-0100</li>
              <li>📍 123 Hope Street, NY 10001</li>
            </ul>
            <div className="footer-badge">
              <span>🏆</span>
              <div>
                <strong>Certified NGO</strong>
                <small>Registered Non-Profit</small>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} ZeroHunger. All rights reserved. Made with ❤️ to fight hunger.</p>
          <p className="sdg-badge">🎯 Supporting UN SDG #2: Zero Hunger</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
