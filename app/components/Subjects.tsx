'use client';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './Subjects.module.css';

const subjects = [
  { icon: '🐍', name: 'Python', desc: 'From basics to OOP and beyond', color: '#fef3c7', accent: '#d97706' },
  { icon: '⚙️', name: 'C / C++', desc: 'System-level programming mastery', color: '#dbeafe', accent: '#1e3a8a' },
  { icon: '☕', name: 'Java', desc: 'OOP, collections, and more', color: '#dcfce7', accent: '#15803d' },
  { icon: '🌐', name: 'HTML & CSS', desc: 'Web fundamentals and layout', color: '#ffe4e6', accent: '#be185d' },
  { icon: '✨', name: 'JavaScript', desc: 'Dynamic web programming', color: '#fef9c3', accent: '#ca8a04' },
  { icon: '🗄️', name: 'DBMS / SQL', desc: 'Database design and queries', color: '#e0f2fe', accent: '#0284c7' },
  { icon: '🧠', name: 'Data Structures', desc: 'Arrays, trees, graphs & more', color: '#f3e8ff', accent: '#7c3aed' },
  { icon: '💻', name: 'OS Concepts', desc: 'Process, memory & scheduling', color: '#e0f7fa', accent: '#0e7490' },
];

export default function Subjects() {
  useScrollReveal();

  return (
    <section id="subjects" className={`section-padding ${styles.section}`}>
      <div className="container">
        <div className={`${styles.head} fade-up`}>
          <span className="section-tag">🔬 Core Areas</span>
          <h2 className="section-title">Featured Subjects</h2>
          <p className="section-subtitle">
            Expertise across a comprehensive range of computer science and programming disciplines.
          </p>
        </div>

        <div className={styles.grid}>
          {subjects.map((s, i) => (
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
