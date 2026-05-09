import React from 'react';
import './Footer.css';

export default function Footer() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer>
      <div className="footer-inner">
        <div>
          <a href="#hero" className="footer-logo" onClick={(e) => scrollTo(e, '#hero')}>
            <div className="logo-mark">a</div>
            ADDOORA
          </a>
          <div className="footer-tagline">stop being a bore</div>
        </div>

        <div className="footer-socials">
          <a href="#" className="footer-social">IG</a>
          <a href="#" className="footer-social">LI</a>
          <a href="#" className="footer-social">TW</a>
          <a href="#" className="footer-social">BE</a>
        </div>

        <p className="footer-copy">© 2025 ADDOORA. All rights reserved.</p>
      </div>
    </footer>
  );
}
