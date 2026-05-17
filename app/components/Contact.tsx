'use client';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './Contact.module.css';

export default function Contact() {
  useScrollReveal();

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
              <div className={styles.card}>
                <div className={styles.cardIcon}>📍</div>
                <div>
                  <h4>Location</h4>
                  <p>123 Education Hub, Tech Street, City, State - 123456</p>
                </div>
              </div>
              <div className={styles.card}>
                <div className={styles.cardIcon}>📞</div>
                <div>
                  <h4>Call Us</h4>
                  <p>+91 98765 43210</p>
                </div>
              </div>
              <div className={styles.card}>
                <div className={styles.cardIcon}>💬</div>
                <div>
                  <h4>WhatsApp</h4>
                  <p>+91 98765 43210</p>
                </div>
              </div>
              <div className={styles.card}>
                <div className={styles.cardIcon}>✉️</div>
                <div>
                  <h4>Email</h4>
                  <p>info@bamdevdascoaching.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className={`${styles.formSide} fade-left delay-200`}>
            <div className={styles.formCard}>
              <h3 className={styles.formTitle}>Send an Inquiry</h3>
              <form className={styles.form} onSubmit={e => e.preventDefault()}>
                <div className={styles.inputGroup}>
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" placeholder="John Doe" required />
                </div>
                <div className={styles.row}>
                  <div className={styles.inputGroup}>
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" placeholder="+91 xxxxx xxxxx" required />
                  </div>
                  <div className={styles.inputGroup}>
                    <label htmlFor="course">Interested In</label>
                    <select id="course" required defaultValue="">
                      <option value="" disabled>Select a course</option>
                      <option value="school">Class 1-10 Basics</option>
                      <option value="highschool">Class 11-12 Comp. Apps</option>
                      <option value="bca">BCA Subjects</option>
                      <option value="btech">B.Tech Coaching</option>
                      <option value="other">Other / General Inquiry</option>
                    </select>
                  </div>
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="message">Message (Optional)</label>
                  <textarea id="message" rows={4} placeholder="How can we help you?"></textarea>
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
