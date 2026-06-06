'use client';
import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './Contact.module.css';

export default function Contact() {
  useScrollReveal();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let text = `Hello BD Computer Sir! 👋\n\nI am reaching out from your website to enquire about the following course:\n*${formData.course || 'General Enquiry'}*\n\n`;
    text += `*My Details:*\n`;
    text += `👤 Name: ${formData.name}\n`;
    if (formData.phone) text += `📞 Phone: ${formData.phone}\n`;
    if (formData.message) text += `\n*Additional Details:*\n${formData.message}\n\n`;
    text += `Looking forward to hearing back from you!`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/918910870134?text=${encodedText}`, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  return (
    <section id="contact" className={`section-padding ${styles.section}`}>
      <div className="container">
        <div className={styles.inner}>
          {/* Info Side */}
          <div className={`${styles.infoSide} fade-right`}>
            <span className="section-tag">📞 Get In Touch</span>
            <h2 className="section-title">Ready to Start Learning?</h2>
            <p className="section-subtitle" style={{ marginBottom: '40px' }}>
              Have questions or want to enroll? Reach out to us or drop by our center.
            </p>

            <div className={styles.contactCards}>
              <a href="https://www.google.com/maps/search/?api=1&query=Mastarpara,+Rammohan+Place,+Konnagar,+West+Bengal+712235" target="_blank" rel="noreferrer" className={styles.card} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className={styles.cardIcon}>📍</div>
                <div>
                  <h4>Location</h4>
                  <p>Mastarpara, Rammohan Place,<br/>Konnagar, West Bengal 712235</p>
                </div>
              </a>
              <a href="tel:+918910870134" className={styles.card} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className={styles.cardIcon}>📞</div>
                <div>
                  <h4>Call Us</h4>
                  <p>+91 891 087 0134</p>
                </div>
              </a>
              <a href="https://wa.me/918910870134" target="_blank" rel="noreferrer" className={styles.card} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className={styles.cardIcon}>💬</div>
                <div>
                  <h4>WhatsApp</h4>
                  <p>+91 891 087 0134</p>
                </div>
              </a>
              <a href="mailto:bdcomputersir@gmail.com" className={styles.card} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className={styles.cardIcon}>✉️</div>
                <div>
                  <h4>Email</h4>
                  <p>bdcomputersir@gmail.com</p>
                </div>
              </a>
            </div>
          </div>

          {/* Form Side */}
          <div className={`${styles.formSide} fade-left delay-200`}>
            <div className={styles.formCard}>
              <h3 className={styles.formTitle}>Send an Inquiry</h3>
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.inputGroup}>
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" placeholder="John Doe" required value={formData.name} onChange={handleChange} />
                </div>
                <div className={styles.row}>
                  <div className={styles.inputGroup}>
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" placeholder="+91 xxxxx xxxxx" required value={formData.phone} onChange={handleChange} />
                  </div>
                  <div className={styles.inputGroup}>
                    <label htmlFor="course">Interested In</label>
                    <select id="course" required value={formData.course} onChange={handleChange}>
                      <option value="" disabled>Select a course</option>
                      <option value="Class VII - X (CBSE / ICSE)">Class VII - X (CBSE / ICSE)</option>
                      <option value="Class XI - XII (ISC / CBSE / HS Computer Science)">Class XI - XII (ISC / CBSE / HS Computer Science)</option>
                      <option value="BCA">BCA</option>
                      <option value="B.Tech">B.Tech</option>
                      <option value="B.Sc Computer Science">B.Sc Computer Science</option>
                      <option value="BBA Programming">BBA Programming</option>
                      <option value="Programming Courses">Programming Courses</option>
                      <option value="Other / General Inquiry">Other / General Inquiry</option>
                    </select>
                  </div>
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="message">Message (Optional)</label>
                  <textarea id="message" rows={4} placeholder="How can we help you?" value={formData.message} onChange={handleChange}></textarea>
                </div>
                <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
