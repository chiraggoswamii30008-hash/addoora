import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './About.css';

const stats = [
  { num: '5', suffix: '+', label: 'Years Disrupting' },
  { num: '80', suffix: '+', label: 'Brands Built' },
  { num: '3', suffix: 'x', label: 'Avg. ROAS Growth' },
  { num: '12', suffix: 'M+', label: 'Reach Generated' },
];

function FadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about">
      <div className="about-layout">
        <FadeUp delay={0}>
          <div className="about-text">
            <p className="section-label">Who We Are</p>
            <h2 className="section-title">
              WE'RE NOT YOUR <span style={{ color: 'var(--red)' }}>AVERAGE</span> AGENCY.
            </h2>
            <p><strong>ADDOORA is a digital marketing force</strong> built for brands that refuse to be forgettable. We don't follow trends — we set them, break them, and build something better.</p>
            <p>Born from the frustration of seeing great products get buried under <em>mediocre marketing</em>, we exist to fix that. Our team is obsessive about impact — every pixel, every post, every campaign has a purpose.</p>
            <p>We work with ambitious brands and founders who want to grow fast, look incredible, and actually stand out in a world drowning in noise.</p>
            <a href="#contact" className="btn-primary" style={{ marginTop: 16, display: 'inline-flex' }} onClick={(e) => scrollTo(e, '#contact')}>
              Work With Us
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </FadeUp>

        <FadeUp delay={0.2}>
          <div className="about-visual">
            <div className="about-big-a">A</div>
            <div className="about-stats">
              {stats.map((s, i) => (
                <motion.div
                  className="stat-block"
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 * i }}
                >
                  <span className="stat-num">{s.num}<span>{s.suffix}</span></span>
                  <span className="stat-label">{s.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
