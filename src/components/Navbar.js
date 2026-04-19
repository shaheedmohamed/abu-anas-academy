import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import { IoMdMoon } from 'react-icons/io';
import '../styles/Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  const navLinks = [
    { label: 'الرئيسية', id: 'hero' },
    { label: 'عن الأكاديمية', id: 'about' },
    { label: 'البرامج', id: 'courses' },
    { label: 'آراء الطلاب', id: 'testimonials' },
    { label: 'تواصل معنا', id: 'contact' },
  ];

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="navbar-container">
          <div className="navbar-logo" onClick={() => scrollToSection('hero')}>
            <div className="navbar-logo-icon">
              <IoMdMoon />
            </div>
            <div className="navbar-logo-text">
              <h1>أكاديمية أبو أنس</h1>
              <span>لتحفيظ القرآن الكريم</span>
            </div>
          </div>

          <ul className="navbar-links">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}>{link.label}</a>
              </li>
            ))}
            <li>
              <a
                href="https://wa.me/201038348770"
                target="_blank"
                rel="noopener noreferrer"
                className="navbar-cta"
              >
                سجّل الآن
              </a>
            </li>
          </ul>

          <button
            className="navbar-mobile-toggle"
            onClick={() => setMobileOpen(true)}
            aria-label="فتح القائمة"
          >
            <FaBars />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar-mobile-menu open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              className="mobile-close-btn"
              onClick={() => setMobileOpen(false)}
              aria-label="إغلاق القائمة"
            >
              <FaTimes />
            </button>
            {navLinks.map((link, i) => (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="https://wa.me/201038348770"
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-cta"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.08 }}
              style={{ marginTop: 10 }}
            >
              سجّل الآن
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
