import React from 'react';
import { motion } from 'framer-motion';
import './Services.css';

const services = [
  { num: '01', icon: '◈', name: 'Branding', desc: 'Identity systems that stick. Logo, voice, visual language — built to own a category.' },
  { num: '02', icon: '◉', name: 'Social Media', desc: 'Content that gets shared, saves, and sells. We manage channels like a media brand.' },
  { num: '03', icon: '◎', name: 'Performance Ads', desc: 'Meta, Google, TikTok — paid campaigns engineered for ROAS that moves the needle.' },
  { num: '04', icon: '◆', name: 'Content Strategy', desc: 'Editorial direction with a purpose. From pillars to production — no filler content.' },
  { num: '05', icon: '◇', name: 'Creative Campaigns', desc: 'Big ideas executed fearlessly. Launches, activations, and moments that get talked about.' },
];

export default function Services() {
  return (
    <section id="services">
      <motion.div
        className="services-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div>
          <p className="section-label">What We Do</p>
          <h2 className="section-title">OUR<br /><span style={{ color: 'var(--red)' }}>ARSENAL.</span></h2>
        </div>
        <p className="services-sub">Five core disciplines. One obsessive goal: make your brand impossible to scroll past.</p>
      </motion.div>

      <div className="services-grid">
        {services.map((s, i) => (
          <motion.div
            className="service-card"
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
            whileHover={{ y: -4 }}
          >
            <span className="service-num">{s.num}</span>
            <span className="service-icon">{s.icon}</span>
            <h3 className="service-name">{s.name}</h3>
            <p className="service-desc">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
