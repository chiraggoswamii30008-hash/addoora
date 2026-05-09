import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const PlayIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polygon points="10 8 16 12 10 16 10 8" />
  </svg>
);

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.4 },
  },
};

const wordVariants = {
  hidden: { y: '110%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero">
      <div className="hero-bg" />
      <div className="hero-noise" />
      <div className="hero-grid-lines" />

      <motion.div
        className="hero-red-bar"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        style={{ transformOrigin: 'top' }}
      />

      <div className="hero-content">
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          Digital Marketing Agency
        </motion.p>

        <motion.h1
          className="hero-headline"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <span className="hero-word-wrapper">
            <motion.span className="hero-word" variants={wordVariants} style={{ display: 'inline-block' }}>MAKE</motion.span>
          </span>
          <br />
          <span className="hero-word-wrapper">
            <motion.span className="hero-word" variants={wordVariants} style={{ display: 'inline-block' }}>
              <span className="outline-text">NOISE</span><span className="accent-word">.</span>
            </motion.span>
          </span>
          <br />
          <span className="hero-word-wrapper">
            <motion.span className="hero-word" variants={wordVariants} style={{ display: 'inline-block' }}>GET</motion.span>
          </span>
          <br />
          <span className="hero-word-wrapper">
            <motion.span className="hero-word" variants={wordVariants} style={{ display: 'inline-block' }}>NOTICED.</motion.span>
          </span>
        </motion.h1>

        <motion.div
          className="hero-bottom"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 1.1 }}
        >
          <p className="hero-sub">
            We build brands that are <em>impossible to ignore</em>. Bold strategy. Sharp creative. Results that move the needle — not just the mood board.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn-primary" onClick={(e) => scrollTo(e, '#contact')}>
              Start a Project <ArrowIcon />
            </a>
            <a href="#work" className="btn-ghost" onClick={(e) => scrollTo(e, '#work')}>
              <PlayIcon /> See Our Work
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero-scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
      >
        <div className="scroll-line" />
        <span className="scroll-label">Scroll</span>
      </motion.div>
    </section>
  );
}
