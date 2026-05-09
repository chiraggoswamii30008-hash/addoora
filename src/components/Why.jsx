import React from 'react';
import { motion } from 'framer-motion';
import './Why.css';

const reasons = [
  { num: '01', title: 'Strategy First, Always', desc: 'We never touch execution without a sharp strategy. Every move has a reason, every reason has a goal.' },
  { num: '02', title: 'Creative That Converts', desc: 'We balance bold creative with performance data. Beautiful work that actually drives results.' },
  { num: '03', title: 'Full-Funnel Thinking', desc: 'From awareness to conversion — we build systems, not one-off campaigns that go nowhere.' },
  { num: '04', title: 'Category Ownership Mindset', desc: "We don't help you compete. We help you own. There's a difference, and you'll feel it." },
  { num: '05', title: 'Zero Fluff. Pure Output.', desc: 'No agency fluff, no endless decks. We move fast, build sharp, and report clearly.' },
];

export default function Why() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="why">
      <div className="why-layout">
        <motion.div
          className="why-intro"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-label">Why ADDOORA</p>
          <h2 className="section-title">WE<br />DELIVER<br /><span style={{ color: 'var(--red)' }}>RESULTS.</span></h2>
          <p>Not vibes. Not vanity metrics. Real, measurable, compounding growth for your brand.</p>
          <a href="#contact" className="btn-primary" style={{ display: 'inline-flex' }} onClick={(e) => scrollTo(e, '#contact')}>
            Get Started
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>

        <div className="why-list">
          {reasons.map((r, i) => (
            <motion.div
              className="why-item"
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 }}
            >
              <span className="why-num">{r.num}</span>
              <div className="why-content">
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
