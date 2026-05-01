import React, { useState } from 'react';
import { toast } from 'react-toastify';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    toast.success('✅ Message sent! We\'ll get back to you within 24 hours.');
    setForm({ name: '', email: '', subject: '', message: '' });
    setLoading(false);
  };

  return (
    <div className="contact-page">
      <div className="page-header">
        <div className="container">
          <h1>📞 Contact Us</h1>
          <p>Have a question or want to partner with us? We'd love to hear from you.</p>
        </div>
      </div>

      <div className="container contact-container">
        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p>
              Whether you're a potential donor, need assistance, or want to partner with us,
              our team is here to help.
            </p>

            <div className="contact-items">
              {[
                { icon: '📧', label: 'Email', value: 'info@zerohunger.org', sub: 'We reply within 24 hours' },
                { icon: '📞', label: 'Phone', value: '+1 (800) 555-0100', sub: 'Mon-Fri, 9am-6pm EST' },
                { icon: '📍', label: 'Address', value: '123 Hope Street', sub: 'New York, NY 10001' },
                { icon: '💬', label: 'Live Chat', value: 'Available on website', sub: 'Mon-Fri, 9am-9pm EST' },
              ].map((item, i) => (
                <div className="contact-item" key={i}>
                  <div className="contact-item-icon">{item.icon}</div>
                  <div>
                    <small>{item.label}</small>
                    <strong>{item.value}</strong>
                    <span>{item.sub}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-social">
              <h4>Follow Us</h4>
              <div className="social-row">
                {['📘 Facebook', '🐦 Twitter', '📸 Instagram', '💼 LinkedIn'].map((s, i) => (
                  <a key={i} href="#!" className="social-btn">{s}</a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-card card">
            <h2>Send a Message</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    className="form-input"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <select name="subject" className="form-input" value={form.subject} onChange={handleChange}>
                  <option value="">Select a topic...</option>
                  <option value="donation">Food Donation</option>
                  <option value="request">Food Request</option>
                  <option value="volunteer">Volunteering</option>
                  <option value="partnership">Partnership</option>
                  <option value="technical">Technical Support</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Message *</label>
                <textarea
                  name="message"
                  className="form-input"
                  rows={5}
                  placeholder="Tell us how we can help..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Sending...' : '📤 Send Message'}
              </button>
            </form>
          </div>
        </div>

        {/* FAQ */}
        <section className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            {[
              { q: 'Is ZeroHunger free to use?', a: 'Yes! ZeroHunger is completely free for donors, receivers, and volunteers.' },
              { q: 'How do I know the food is safe?', a: 'All donors agree to our food safety guidelines. We encourage proper labeling and timely pickup.' },
              { q: 'Can businesses donate food?', a: 'Absolutely! Restaurants, grocery stores, and businesses are welcome to donate surplus food.' },
              { q: 'How quickly can I get food?', a: 'Once a request is accepted, you can coordinate pickup directly with the donor, often within hours.' },
            ].map((faq, i) => (
              <div className="faq-item" key={i}>
                <h4>❓ {faq.q}</h4>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
