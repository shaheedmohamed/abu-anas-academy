import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaChevronDown } from 'react-icons/fa';
import { BsBookHalf } from 'react-icons/bs';
import '../styles/Hero.css';

const Hero = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-bg-pattern" />
      <div className="hero-gradient-orb orb-1" />
      <div className="hero-gradient-orb orb-2" />
      <div className="hero-gradient-orb orb-3" />

      <div className="hero-content">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="hero-badge-dot" />
          التسجيل متاح الآن
        </motion.div>

        <motion.p
          className="hero-quran-verse quran-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          ﴿ وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا ﴾
        </motion.p>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          أكاديمية <span>أبو أنس</span>
          <br />
          لتحفيظ القرآن الكريم
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          رحلتك في حفظ كتاب الله تبدأ هنا. نقدم برامج أونلاين متخصصة في تحفيظ القرآن الكريم
          وتعليم أحكام التجويد مع نخبة من المعلمين المتميزين — من أي مكان في العالم.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
        >
          <a
            href="https://wa.me/201038348770?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%AA%D8%B3%D8%AC%D9%8A%D9%84%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A3%D9%83%D8%A7%D8%AF%D9%8A%D9%85%D9%8A%D8%A9"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn-primary"
          >
            <FaWhatsapp size={20} />
            سجّل عبر واتساب
          </a>

          <button
            className="hero-btn-secondary"
            onClick={() => scrollToSection('courses')}
          >
            <BsBookHalf size={18} />
            استعرض البرامج
          </button>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
        >
          <div className="hero-stat">
            <span className="hero-stat-number">+500</span>
            <span className="hero-stat-label">طالب وطالبة</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-number">+15</span>
            <span className="hero-stat-label">معلم ومعلمة</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-number">+50</span>
            <span className="hero-stat-label">حافظ للقرآن</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-number">+3</span>
            <span className="hero-stat-label">سنوات من العطاء</span>
          </div>
        </motion.div>
      </div>

      <div className="hero-scroll-indicator">
        <FaChevronDown />
        <div className="scroll-line" />
      </div>
    </section>
  );
};

export default Hero;
