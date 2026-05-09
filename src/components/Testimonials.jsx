import React from 'react';
import { motion } from 'framer-motion';
import './Testimonials.css';

const testimonials = [
  { text: "ADDOORA didn't just rebrand us — they repositioned us entirely. Within three months we were getting inbound leads from clients we used to chase.", name: 'Riya Mehta', role: 'Founder, Velour Co.', avatar: 'R' },
  { text: "Six-point-two ROAS on a cold audience. That's not luck — that's strategy and creative working together. These guys genuinely understand performance.", name: 'Arjun Singh', role: 'CEO, NÔRD Apparel', avatar: 'A' },
  { text: "We went viral on our launch day — organically. I didn't think that was possible in our category. ADDOORA proved me wrong. Worth every rupee.", name: 'Priya Kapoor', role: 'CMO, Luma Beauty', avatar: 'P' },
];

export default function Testimonials() {
  return (
    <section id="testimonials">
      <motion.div
        className="testi-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="section-label">Client Results</p>
        <h2 className="section-title">THE PROOF<br />IS <span style={{ color: 'var(--red)' }}>IN THE</span><br />NUMBERS.</h2>
      </motion.div>

      <div className="testi-grid">
        {testimonials.map((t, i) => (
          <motion.div
            className="testi-card"
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
            whileHover={{ y: -6, transition: { duration: 0.3 } }}
          >
            <div className="testi-quote-mark">"</div>
            <div className="testi-stars">★★★★★</div>
            <p className="testi-text">{t.text}</p>
            <div className="testi-author">
              <div className="testi-avatar">{t.avatar}</div>
              <div>
                <div className="testi-name">{t.name}</div>
                <div className="testi-role">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
