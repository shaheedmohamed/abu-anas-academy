import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BsStarFill } from 'react-icons/bs';
import '../styles/Testimonials.css';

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

const Testimonials = () => {
  const testimonials = [
    {
      text: 'أكاديمية أبو أنس غيّرت حياتي تماماً. بفضل الله ثم بفضل المعلمين المتميزين، تمكنت من حفظ عشرة أجزاء في أقل من سنة. جعلا الحفظ سهلاً وممتعاً.',
      name: 'أحمد محمد',
      role: 'طالب في برنامج التحفيظ',
      initial: 'أ',
    },
    {
      text: 'ما يميز الأكاديمية هو الاهتمام بالجودة وليس الكم فقط. ابني يحفظ بإتقان ويحب حضور الحلقات. أشكر كل القائمين على هذا العمل المبارك.',
      name: 'أم يوسف',
      role: 'ولية أمر',
      initial: 'ي',
    },
    {
      text: 'درست التجويد في أماكن كثيرة لكن المنهج هنا مختلف تماماً. تعلمت القراءة الصحيحة وأصبحت أستطيع تلاوة القرآن بثقة. أنصح الجميع بالتسجيل.',
      name: 'محمد عبد الله',
      role: 'طالب في برنامج التجويد',
      initial: 'م',
    },
  ];

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-container">
        <FadeInUp>
          <div className="section-header">
            <div className="section-label">
              <span className="section-label-line" />
              آراء طلابنا
              <span className="section-label-line" />
            </div>
            <h2 className="section-title">
              ماذا يقول <span>طلابنا</span> عنّا
            </h2>
            <p className="section-subtitle">
              نفخر بثقة طلابنا وأولياء أمورهم في أكاديميتنا
            </p>
          </div>
        </FadeInUp>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <FadeInUp key={i} delay={0.15 * i}>
              <div className="testimonial-card">
                <div className="testimonial-quote">"</div>
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, j) => (
                    <BsStarFill key={j} />
                  ))}
                </div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.initial}</div>
                  <div className="testimonial-author-info">
                    <h5>{t.name}</h5>
                    <p>{t.role}</p>
                  </div>
                </div>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
