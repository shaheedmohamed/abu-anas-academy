import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaWhatsapp, FaClock, FaUsers, FaGraduationCap } from 'react-icons/fa';
import { BsBookHalf, BsMusicNoteBeamed, BsStarFill, BsPeopleFill } from 'react-icons/bs';
import { IoMdMoon } from 'react-icons/io';
import { GiOpenBook } from 'react-icons/gi';
import '../styles/Courses.css';

const FadeInUp = ({ children, delay = 0 }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
};

const Courses = () => {
  const courses = [
    {
      title: 'تحفيظ القرآن الكريم',
      desc: 'برنامج أونلاين شامل لحفظ القرآن الكريم كاملاً مع المراجعة والتثبيت بإشراف معلمين متخصصين.',
      icon: <BsBookHalf />,
      gradient: 'linear-gradient(135deg, #1a5c2a, #2d8a4e)',
      badge: 'الأكثر طلباً',
      duration: 'مرن حسب المستوى',
      students: 'فردي / جماعي',
    },
    {
      title: 'التجويد والإتقان',
      desc: 'تعلم أحكام التجويد النظرية والتطبيقية أونلاين مع التدريب على القراءة الصحيحة.',
      icon: <IoMdMoon />,
      gradient: 'linear-gradient(135deg, #c8a24e, #9a7a2e)',
      badge: 'مميز',
      duration: '3 أشهر',
      students: 'حلقات صغيرة',
    },
    {
      title: 'حلقات المراجعة والتثبيت',
      desc: 'حلقات أونلاين مخصصة لمراجعة الحفظ وتثبيته مع متابعة دورية وتقييم مستمر.',
      icon: <GiOpenBook />,
      gradient: 'linear-gradient(135deg, #2d8a4e, #1a5c2a)',
      badge: 'جديد',
      duration: 'مستمر',
      students: 'مجموعات صغيرة',
    },
    {
      title: 'إعداد المعلمين',
      desc: 'برنامج متقدم أونلاين لتأهيل معلمي القرآن الكريم وتزويدهم بالمهارات التعليمية.',
      icon: <FaGraduationCap />,
      gradient: 'linear-gradient(135deg, #0f3d1a, #1a5c2a)',
      badge: 'متقدم',
      duration: '6 أشهر',
      students: 'محدود العدد',
    },
  ];

  return (
    <section className="courses" id="courses">
      <div className="courses-container">
        <FadeInUp>
          <div className="section-header">
            <div className="section-label">
              <span className="section-label-line" />
              برامجنا
              <span className="section-label-line" />
            </div>
            <h2 className="section-title">
              برامج <span>تعليمية متميزة</span>
            </h2>
            <p className="section-subtitle">
              نقدم مجموعة متنوعة من البرامج التعليمية أونلاين المصممة لتناسب جميع الأعمار والمستويات
            </p>
          </div>
        </FadeInUp>

        <div className="courses-grid">
          {courses.map((course, i) => (
            <FadeInUp key={i} delay={0.15 * i}>
              <div className="course-card">
                <div className="course-card-image">
                  <div
                    className="course-card-gradient"
                    style={{ background: course.gradient }}
                  >
                    {course.icon}
                  </div>
                  <span className="course-card-badge">{course.badge}</span>
                </div>

                <div className="course-card-body">
                  <h3>{course.title}</h3>
                  <p>{course.desc}</p>

                  <div className="course-card-meta">
                    <div className="course-card-meta-item">
                      <FaClock />
                      {course.duration}
                    </div>
                    <div className="course-card-meta-item">
                      <FaUsers />
                      {course.students}
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/201038348770?text=${encodeURIComponent(`السلام عليكم، أريد الاستفسار عن ${course.title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="course-card-action"
                  >
                    <FaWhatsapp />
                    استفسر الآن
                  </a>
                </div>
              </div>
            </FadeInUp>
          ))}
        </div>

        <FadeInUp delay={0.3}>
          <div className="courses-cta">
            <p>لا تتردد في التواصل معنا للاستفسار عن أي برنامج</p>
            <a
              href="https://wa.me/201038348770?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%AA%D8%B3%D8%AC%D9%8A%D9%84%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A3%D9%83%D8%A7%D8%AF%D9%8A%D9%85%D9%8A%D8%A9"
              target="_blank"
              rel="noopener noreferrer"
              className="courses-cta-btn"
            >
              <FaWhatsapp size={20} />
              تواصل معنا عبر واتساب
            </a>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
};

export default Courses;
