import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.designerHeading}>
          <div className={styles.designerText}>
            <span className={styles.designerTag}>Website Created By</span>
            <h3>Debayan Manna</h3>
            <p>Crafting premium digital experiences and modern web applications. Looking for a stunning website for your business?</p>
          </div>
          <a href="https://debayanmanna.vercel.app/" target="_blank" rel="noopener noreferrer" className={styles.designerBtn}>
            Find Me <span>→</span>
          </a>
        </div>
        <div className={styles.divider}></div>
      </div>

      <div className={`container ${styles.grid}`}>
        <div className={styles.col}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>📚</span>
            <div>
              <span className={styles.logoMain}>Bamdev Das</span>
              <span className={styles.logoSub}>Coaching Classes</span>
            </div>
          </div>
          <p className={styles.desc}>
            Empowering students with technical excellence and conceptual clarity for over 15 years.
          </p>
          <div className={styles.socials}>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="LinkedIn">IN</a>
          </div>
        </div>

        <div className={styles.col}>
          <h4>Quick Links</h4>
          <ul className={styles.links}>
            <li><a href="#about">About Us</a></li>
            <li><a href="#courses">Courses</a></li>
            <li><a href="#why-us">Why Choose Us</a></li>
            <li><a href="#gallery">Gallery</a></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4>Legal</h4>
          <ul className={styles.links}>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Refund Policy</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p>© {new Date().getFullYear()} Bamdev Das Coaching Classes. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
