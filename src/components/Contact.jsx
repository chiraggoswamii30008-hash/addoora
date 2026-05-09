import React, { useState } from 'react';
import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';
import './Contact.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', brand: '', service: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const fieldVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1, y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 },
    }),
  };

  return (
    <section id="contact">
      <div className="contact-layout">
        <motion.div
          className="contact-left"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-label">Let's Work</p>
          <h2 className="section-title contact-title">
            READY TO<br /><span style={{ color: 'var(--red)' }}>STOP</span><br />BEING<br />A BORE?
          </h2>
          <p>Tell us about your brand. We'll tell you exactly how to make it impossible to ignore.</p>
          <div className="contact-info-list">
            <div className="contact-info-item">
              <div className="contact-info-icon">@</div>
              <a href="mailto:hello@addoora.com" className="contact-info-text">hello@addoora.com</a>
            </div>
            <div className="contact-info-item">
              <div className="contact-info-icon">↗</div>
              <a href="#" className="contact-info-text">instagram.com/addoora</a>
            </div>
            <div className="contact-info-item">
              <div className="contact-info-icon">◎</div>
              <a href="#" className="contact-info-text">linkedin.com/company/addoora</a>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="contact-form"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <div className="form-row">
            <motion.div className="form-field" custom={0} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <label>Your Name</label>
              <input type="text" name="name" placeholder="Full name" value={form.name} onChange={handleChange} />
            </motion.div>
            <motion.div className="form-field" custom={1} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <label>Email</label>
              <input type="email" name="email" placeholder="your@email.com" value={form.email} onChange={handleChange} />
            </motion.div>
          </div>

          <motion.div className="form-field" custom={2} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <label>Brand / Company</label>
            <input type="text" name="brand" placeholder="Your brand name" value={form.brand} onChange={handleChange} />
          </motion.div>

          <motion.div className="form-field" custom={3} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <label>Service Needed</label>
            <select name="service" value={form.service} onChange={handleChange}>
              <option value="" disabled>Select a service</option>
              <option>Branding</option>
              <option>Social Media Marketing</option>
              <option>Performance Ads</option>
              <option>Content Strategy</option>
              <option>Creative Campaigns</option>
              <option>Full Retainer</option>
            </select>
          </motion.div>

          <motion.div className="form-field" custom={4} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <label>Tell Us About Your Brand</label>
            <textarea name="message" placeholder="What are you building, and why does it matter?" value={form.message} onChange={handleChange} />
          </motion.div>

          <MagneticButton strength={0.2}>
            <button
              className={`form-submit ${submitted ? 'submitted' : ''}`}
              onClick={handleSubmit}
            >
              {submitted ? '✓ Message Received' : (
                <>
                  Send It
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
