import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaWhatsapp, FaPhone, FaFacebookF, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import '../styles/Contact.css';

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

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `السلام عليكم، أنا ${formData.name}%0Aالموضوع: ${formData.subject}%0A${formData.message}%0Aرقم التواصل: ${formData.phone}`;
    window.open(`https://wa.me/201038348770?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const contactMethods = [
    {
      icon: 'whatsapp',
      iconComp: <FaWhatsapp />,
      title: 'واتساب',
      detail: '01038348770',
      href: 'https://wa.me/201038348770',
    },
    {
      icon: 'phone',
      iconComp: <FaPhone />,
      title: 'اتصل بنا',
      detail: '01038348770',
      href: 'tel:+201038348770',
    },
    {
      icon: 'facebook',
      iconComp: <FaFacebookF />,
      title: 'فيسبوك',
      detail: 'صفحتنا على فيسبوك',
      href: 'https://www.facebook.com/share/1CHsFvgkip/',
    },
  ];

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <FadeInUp>
          <div className="section-header">
            <div className="section-label">
              <span className="section-label-line" />
              تواصل معنا
              <span className="section-label-line" />
            </div>
            <h2 className="section-title">
              نسعد <span>بتواصلكم</span>
            </h2>
            <p className="section-subtitle">
              لا تتردد في التواصل معنا للاستفسار عن البرامج أو التسجيل
            </p>
          </div>
        </FadeInUp>

        <div className="contact-grid">
          <FadeInUp delay={0.1}>
            <div className="contact-info">
              <h3>طرق التواصل</h3>
              <p>
                يسعدنا تواصلكم معنا عبر أي من الوسائل التالية. واتساب هو الطريقة الأسرع للرد عليكم.
              </p>

              <div className="contact-methods">
                {contactMethods.map((method, i) => (
                  <motion.a
                    key={i}
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-method-card"
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className={`contact-method-icon ${method.icon}`}>
                      {method.iconComp}
                    </div>
                    <div className="contact-method-text">
                      <h4>{method.title}</h4>
                      <p>{method.detail}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <a
                href="https://wa.me/201038348770?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-whatsapp-cta"
              >
                <FaWhatsapp />
                <div>
                  <h4>تواصل مباشرة عبر واتساب</h4>
                  <p>الرد خلال دقائق إن شاء الله</p>
                </div>
              </a>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <div className="contact-form-wrapper">
              <h3>أرسل لنا رسالة</h3>
              <p>سيتم إرسال رسالتك عبر واتساب مباشرة</p>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>الاسم الكامل</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="أدخل اسمك"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>رقم الهاتف</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="أدخل رقم هاتفك"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>الموضوع</label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="مثال: استفسار عن برنامج التحفيظ"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>الرسالة</label>
                  <textarea
                    name="message"
                    placeholder="اكتب رسالتك هنا..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="form-submit-btn">
                  <FaPaperPlane />
                  إرسال عبر واتساب
                </button>
              </form>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
};

export default Contact;
