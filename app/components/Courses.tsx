'use client';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './Courses.module.css';

const courses = [
  {
    emoji: '🖥️',
    level: 'Foundation',
    title: 'Class 1–5 Computer Basics',
    desc: 'Building a strong foundation in basic computer operations and digital literacy for young learners.',
    tags: ['Digital Literacy', 'MS Office', 'Internet Safety'],
    color: '#dbeafe',
    accent: '#3b82f6',
  },
  {
    emoji: '📐',
    level: 'Intermediate',
    title: 'Class 6–10 Computer Science',
    desc: 'Introduction to programming logic, basic coding, and essential software applications.',
    tags: ['Programming Logic', 'QBasic', 'HTML'],
    color: '#ede9fe',
    accent: '#7c3aed',
  },
  {
    emoji: '🎓',
    level: 'Advanced',
    title: 'Class 11–12 Computer Applications',
    desc: 'In-depth study of core concepts, preparing students for board exams and competitive technical fields.',
    tags: ['C++', 'Data Structures', 'Board Prep'],
    color: '#dcfce7',
    accent: '#16a34a',
  },
  {
    emoji: '⚙️',
    level: 'Core',
    title: 'Programming Fundamentals',
    desc: 'Core logic building, algorithms, and data structures essential for any aspiring software developer.',
    tags: ['Algorithms', 'Logic Building', 'Problem Solving'],
    color: '#fef3c7',
    accent: '#d97706',
  },
  {
    emoji: '📚',
    level: 'Degree',
    title: 'BCA Subjects',
    desc: 'Specialized coaching for BCA curriculum including C, C++, DBMS, and Operating Systems.',
    tags: ['C/C++', 'DBMS', 'OS Concepts'],
    color: '#fce7f3',
    accent: '#db2777',
  },
  {
    emoji: '🚀',
    level: 'Engineering',
    title: 'B.Tech Computer Science',
    desc: 'Advanced technical subjects, project guidance, and interview preparation for engineering students.',
    tags: ['DSA', 'System Design', 'Interview Prep'],
    color: '#dbeafe',
    accent: '#1e3a8a',
  },
  {
    emoji: '🗄️',
    level: 'Specialized',
    title: 'Database Management',
    desc: 'SQL, relational algebra, normalization, and practical database design concepts.',
    tags: ['SQL', 'Normalization', 'ER Diagrams'],
    color: '#e0f2fe',
    accent: '#0284c7',
  },
  {
    emoji: '🌐',
    level: 'Specialized',
    title: 'Web Development Basics',
    desc: 'HTML, CSS, JavaScript, and responsive design fundamentals for building modern websites.',
    tags: ['HTML/CSS', 'JavaScript', 'Responsive Design'],
    color: '#f0fdf4',
    accent: '#15803d',
  },
  {
    emoji: '💡',
    level: 'Languages',
    title: 'C / C++ / Java / Python',
    desc: 'Master popular programming languages with hands-on coding and practical assignments.',
    tags: ['C', 'Java', 'Python'],
    color: '#fff7ed',
    accent: '#ea580c',
  },
];

export default function Courses() {
  useScrollReveal();

  return (
    <section id="courses" className={`section-padding ${styles.courses}`}>
      <div className="container">
        <div className={`${styles.header} fade-up`}>
          <span className="section-tag">📋 Our Programs</span>
          <h2 className="section-title">Comprehensive Courses</h2>
          <p className="section-subtitle">
            Tailored programs for every stage — from young beginners to engineering graduates.
          </p>
        </div>

        <div className={styles.grid}>
          {courses.map((c, i) => (
            <div
              key={i}
              className={`${styles.card} card fade-up`}
              style={{ '--delay': `${i * 0.06}s` } as React.CSSProperties}
            >
              <div className={styles.cardTop} style={{ background: c.color }}>
                <span className={styles.emoji}>{c.emoji}</span>
                <span className={styles.level} style={{ color: c.accent }}>{c.level}</span>
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{c.title}</h3>
                <p className={styles.cardDesc}>{c.desc}</p>
                <div className={styles.tags}>
                  {c.tags.map((tag, j) => (
                    <span key={j} className={styles.tag} style={{ background: c.color, color: c.accent }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
