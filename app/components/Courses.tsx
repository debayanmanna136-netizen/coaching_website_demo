'use client';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './Courses.module.css';

const courses = [
  { icon: '🐍', name: 'Class VII - X', desc: 'CBSE, ICSE', color: '#fef3c7', accent: '#d97706' },
  { icon: '⚙️', name: 'XI & XII', desc: 'ISC, CBSE, HS (Computer Science)', color: '#dbeafe', accent: '#1e3a8a' },
  { icon: '☕', name: 'Undergraduate', desc: 'BCA, B.Tech, B.Sc Computer Science', color: '#dcfce7', accent: '#15803d' },
  { icon: '🌐', name: 'Programming', desc: 'BBA Programming & Computer Applications', color: '#ffe4e6', accent: '#be185d' },
  { icon: '🗄️', name: 'Database Management', desc: 'SQL, Relational Algebra & Design', color: '#e0f2fe', accent: '#0284c7' },
  { icon: '💻', name: 'Web Development', desc: 'HTML, CSS, JavaScript Basics', color: '#f0fdf4', accent: '#15803d' },
  { icon: '💡', name: 'Languages Mastery', desc: 'C, C++, Java, Python', color: '#fff7ed', accent: '#ea580c' },
  { icon: '🧠', name: 'Core Fundamentals', desc: 'Data Structures & Algorithms', color: '#f3e8ff', accent: '#7c3aed' },
];

export default function Courses() {
  useScrollReveal();

  return (
    <section id="courses" className={`section-padding ${styles.section}`}>
      <div className="container">
        <div className={`${styles.head} fade-up`}>
          <span className="section-tag">📋 Our Programs</span>
          <h2 className="section-title">Comprehensive Courses</h2>
          <p className="section-subtitle">
            Tailored programs for every stage — from young beginners to engineering graduates.
          </p>
        </div>

        <div className={styles.grid}>
          {courses.map((s, i) => (
            <div
              key={i}
              className={`${styles.card} fade-up`}
              style={{ '--delay': `${i * 0.07}s`, '--accent': s.accent } as React.CSSProperties}
            >
              <div className={styles.iconWrap} style={{ background: s.color }}>
                <span className={styles.icon}>{s.icon}</span>
              </div>
              <h4 className={styles.name} style={{ color: s.accent }}>{s.name}</h4>
              <p className={styles.desc}>{s.desc}</p>
              <div className={styles.line} style={{ background: s.accent }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
