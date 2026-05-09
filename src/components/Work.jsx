import React from 'react';
import { motion } from 'framer-motion';
import './Work.css';

const projects = [
  { tag: 'Brand Identity', title: 'VELOUR CO.', subtitle: 'Complete brand overhaul — 400% social growth in 90 days', large: true },
  { tag: 'Performance Ads', title: 'NÔRD', subtitle: '6.2x ROAS on Meta in 60 days' },
  { tag: 'Content Strategy', title: 'SOLIS', subtitle: '2M impressions — zero paid budget' },
  { tag: 'Creative Campaign', title: 'KOVA', subtitle: 'Launch campaign — sold out in 3 days' },
  { tag: 'Social Media + Ads', title: 'LUMA BEAUTY', subtitle: 'Scale-up from 0 to ₹1CR revenue — 6 month partnership', large: true },
];

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export default function Work() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="work">
      <motion.div
        className="work-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div>
          <p className="section-label">Selected Work</p>
          <h2 className="section-title">BUILT TO<br /><span style={{ color: 'var(--red)' }}>IMPRESS.</span></h2>
        </div>
        <a href="#contact" className="btn-ghost" style={{ fontSize: 13 }} onClick={(e) => scrollTo(e, '#contact')}>
          Start Your Project
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </motion.div>

      <div className="work-grid">
        {projects.map((p, i) => (
          <motion.div
            className={`work-card${p.large ? ' work-card-large' : ''}`}
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
          >
            <div className={`work-card-bg work-card-bg-${i + 1}`} />
            <div className="work-card-content">
              <span className="work-tag">{p.tag}</span>
              <div>
                <div className="work-info">
                  <div className="work-title">{p.title}</div>
                  <div className="work-subtitle">{p.subtitle}</div>
                </div>
                <div className="work-arrow"><ArrowIcon /></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
