import React from 'react';
import { FaWhatsapp, FaFacebookF, FaPhone, FaHeart } from 'react-icons/fa';
import '../styles/Footer.css';

const Footer = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>أكاديمية أبو أنس</h3>
            <p>
              منصة تعليمية متخصصة في تحفيظ القرآن الكريم وتعليم أحكام التجويد.
              نسعى لبناء جيل حافظ لكتاب الله تعالى بأساليب تعليمية حديثة وفعالة.
            </p>
            <div className="footer-social">
              <a
                href="https://wa.me/201038348770"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="واتساب"
              >
                <FaWhatsapp />
              </a>
              <a
                href="https://www.facebook.com/share/1CHsFvgkip/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="فيسبوك"
              >
                <FaFacebookF />
              </a>
              <a
                href="tel:+201038348770"
                className="footer-social-link"
                aria-label="هاتف"
              >
                <FaPhone />
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h4>روابط سريعة</h4>
            <ul>
              <li><a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>الرئيسية</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>عن الأكاديمية</a></li>
              <li><a href="#courses" onClick={(e) => { e.preventDefault(); scrollToSection('courses'); }}>البرامج</a></li>
              <li><a href="#testimonials" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }}>آراء الطلاب</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>تواصل معنا</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>البرامج</h4>
            <ul>
              <li><a href="#courses" onClick={(e) => { e.preventDefault(); scrollToSection('courses'); }}>تحفيظ القرآن</a></li>
              <li><a href="#courses" onClick={(e) => { e.preventDefault(); scrollToSection('courses'); }}>التجويد والإتقان</a></li>
              <li><a href="#courses" onClick={(e) => { e.preventDefault(); scrollToSection('courses'); }}>المراجعة والتثبيت</a></li>
              <li><a href="#courses" onClick={(e) => { e.preventDefault(); scrollToSection('courses'); }}>إعداد المعلمين</a></li>
            </ul>
          </div>

        </div>

        <div className="footer-contact-row">
          <h4>تواصل معنا</h4>
          <div className="footer-contact-row-items">
            <div className="footer-contact-item">
              <FaWhatsapp />
              <span>01038348770</span>
            </div>
            <div className="footer-contact-item">
              <FaPhone />
              <span>01038348770</span>
            </div>
            <div className="footer-contact-item">
              <FaFacebookF />
              <a
                href="https://www.facebook.com/share/1CHsFvgkip/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'rgba(255,255,255,0.55)' }}
              >
                  الفيسبوك
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>
            © {new Date().getFullYear()} أكاديمية أبو أنس. جميع الحقوق محفوظة.
          </p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            صُنع بـ <FaHeart style={{ color: '#c8a24e', fontSize: '0.8rem' }} /> لخدمة كتاب الله
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
