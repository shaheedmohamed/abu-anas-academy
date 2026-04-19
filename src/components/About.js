import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaQuran, FaCheckCircle, FaUserGraduate, FaAward, FaHeart } from 'react-icons/fa';
import { BsStarFill, BsBookHalf } from 'react-icons/bs';
import { IoMdMoon } from 'react-icons/io';
import '../styles/About.css';

const FadeInUp = ({ children, delay = 0 }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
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

const About = () => {
  const features = [
    'حلقات أونلاين منظمة بإشراف معلمين مؤهلين',
    'متابعة فردية لكل طالب مع تقارير دورية',
    'تعلّم من أي مكان في العالم عبر الإنترنت',
    'مراجعة مستمرة لتثبيت الحفظ',
    'مرونة في المواعيد تناسب جميع الأعمار',
  ];

  const values = [
    {
      icon: <BsBookHalf />,
      title: 'تعليم أونلاين',
      desc: 'حلقات مباشرة عبر الإنترنت تتيح لك التعلم من أي مكان بمرونة تامة',
    },
    {
      icon: <FaUserGraduate />,
      title: 'معلمون متخصصون',
      desc: 'نخبة من المعلمين الحاصلين على إجازات في القراءات والتجويد',
    },
    {
      icon: <FaHeart />,
      title: 'رعاية شاملة',
      desc: 'نهتم بالجانب التربوي والأخلاقي إلى جانب التحفيظ والتعليم',
    },
  ];

  return (
    <section className="about" id="about">
      <div className="about-bg-decoration top-left" />
      <div className="about-bg-decoration bottom-right" />

      <div className="about-container">
        <FadeInUp>
          <div className="section-header">
            <div className="section-label">
              <span className="section-label-line" />
              من نحن
              <span className="section-label-line" />
            </div>
            <h2 className="section-title">
              نبذة عن <span>أكاديمية أبو أنس</span>
            </h2>
            <p className="section-subtitle">
              أكاديمية أونلاين متخصصة في تحفيظ القرآن الكريم وتعليم أحكام التجويد عن بُعد بأساليب حديثة وفعالة
            </p>
          </div>
        </FadeInUp>

        <div className="about-grid">
          <FadeInUp delay={0.2}>
            <div className="about-visual">
              <div className="about-image-frame">
                <div className="about-image-placeholder">
                  <IoMdMoon className="quran-icon" />
                  <p className="placeholder-text">
                    ﴿ إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ ﴾
                  </p>
                </div>
              </div>
              <motion.div
                className="about-floating-card"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="about-floating-card-icon">
                  <FaAward />
                </div>
                <div className="about-floating-card-text">
                  <h4>+3 سنوات</h4>
                  <p>من الخبرة والتميز</p>
                </div>
              </motion.div>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.3}>
            <div className="about-text-content">
              <h3>
                نسعى لبناء جيل <span>حافظ لكتاب الله</span>
              </h3>
              <p>
                أكاديمية أبو أنس هي منصة تعليمية أونلاين متخصصة تهدف إلى تيسير حفظ القرآن الكريم
                وتعليم أحكام التجويد عن بُعد بأسلوب سهل ومبسط. تأسست الأكاديمية على يد نخبة
                من المعلمين المتخصصين الذين يسعون لخدمة كتاب الله تعالى.
              </p>
              <p>
                نؤمن بأن كل مسلم يستطيع حفظ القرآن الكريم إذا توفرت له البيئة المناسبة
                والمنهجية الصحيحة والمتابعة المستمرة، وهذا ما نسعى لتحقيقه في أكاديميتنا.
              </p>

              <div className="about-features-list">
                {features.map((feature, i) => (
                  <motion.div
                    key={i}
                    className="about-feature-item"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 * i }}
                    viewport={{ once: true }}
                  >
                    <div className="about-feature-icon">
                      <FaCheckCircle />
                    </div>
                    {feature}
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeInUp>
        </div>

        <div className="about-values">
          {values.map((value, i) => (
            <FadeInUp key={i} delay={0.15 * i}>
              <div className="about-value-card">
                <div className="about-value-icon">{value.icon}</div>
                <h4>{value.title}</h4>
                <p>{value.desc}</p>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
