'use client';
import Image from 'next/image';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './About.module.css';

const pillars = [
  { icon: '🎯', title: 'Conceptual Clarity', desc: 'Deep understanding over rote memorization' },
  { icon: '💻', title: 'Practical Skills', desc: 'Hands-on coding and real project experience' },
  { icon: '📊', title: 'Exam Readiness', desc: 'Targeted preparation for boards & exams' },
  { icon: '🏆', title: 'Proven Results', desc: '98% success rate across all levels' },
];

export default function About() {
  useScrollReveal();

  return (
    <section id="about" className={styles.about}>
      {/* Translucent BG */}
      <div className={styles.bgWrap}>
        <Image src="/about_bg.png" alt="" fill style={{ objectFit: 'cover' }} />
        <div className={styles.overlay} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={`${styles.textSide} fade-left`}>
          <span className="section-tag">📖 About Us</span>
          <h2 className="section-title" style={{ color: '#fff' }}>
            Where Academic Rigor
            <br />Meets Modern Teaching
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.82)', lineHeight: 1.75, fontSize: '16px', marginBottom: '20px' }}>
            Bamdev Das Coaching Classes specialises in Computer Science and technical subjects from
            school level right through to degree programmes. With over 15 years of structured
            teaching experience, we bridge the gap between curriculum requirements and industry-ready skills.
          </p>
          <p style={{ color: 'rgba(255,255,255,0.72)', lineHeight: 1.75, fontSize: '15px' }}>
            Our small batch sizes ensure every student receives individual attention.
            From foundational digital literacy for young learners to advanced DBMS, Data Structures
            and interview preparation for B.Tech students — we cover it all under one roof.
          </p>

          <a href="#contact" className={`btn-white ${styles.cta}`}>
            Book a Free Demo Class →
          </a>
        </div>

        <div className={`${styles.pillarGrid} fade-right delay-200`}>
          {pillars.map((p, i) => (
            <div key={i} className={styles.pillarCard}>
              <span className={styles.pillarIcon}>{p.icon}</span>
              <h4 className={styles.pillarTitle}>{p.title}</h4>
              <p className={styles.pillarDesc}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
