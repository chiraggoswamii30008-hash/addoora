import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
      <NavLink to="/" className="nav-logo">
        <img src="/logo.png" alt="ADDOORA" className="nav-logo-img" />
        ADDOORA
      </NavLink>
      <ul className="nav-links">
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/services">Services</NavLink></li>
        <li><NavLink to="/work">Work</NavLink></li>
        <li><NavLink to="/results">Results</NavLink></li>
        <li><NavLink to="/contact-us" className="nav-cta">Let's Talk</NavLink></li>
      </ul>
    </nav>
  );
}
