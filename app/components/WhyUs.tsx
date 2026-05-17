'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './WhyUs.module.css';

const reasons = [
  {
    icon: '👨‍🏫',
    title: 'Experienced Guidance',
    desc: 'Expert instruction from seasoned professionals with 15+ years of teaching excellence.',
    highlight: '15+ Years',
  },
  {
    icon: '💡',
    title: 'Practical Learning',
    desc: 'Hands-on approach with live coding sessions, projects, and real-world applications.',
    highlight: 'Hands-On',
  },
  {
    icon: '👥',
    title: 'Individual Attention',
    desc: 'Small batch sizes (max 12 students) ensure every student gets personalised focus.',
    highlight: 'Max 12',
  },
  {
    icon: '🏗️',
    title: 'Strong Fundamentals',
    desc: 'We focus on building a rock-solid knowledge base before moving to advanced topics.',
    highlight: 'Foundation First',
  },
  {
    icon: '⌨️',
    title: 'Programming Focus',
    desc: 'Dedicated emphasis on coding skills, logic building, and algorithmic thinking.',
    highlight: 'Code-First',
  },
  {
    icon: '😊',
    title: 'Student-Friendly',
    desc: 'Approachable, encouraging teaching style that makes complex topics feel simple.',
    highlight: 'Friendly',
  },
  {
    icon: '📝',
    title: 'Exam Support',
    desc: 'Targeted preparation with previous year papers, mock tests, and board exam strategy.',
    highlight: 'Mock Tests',
  },
  {
    icon: '🖥️',
    title: 'Modern Environment',
    desc: 'Well-equipped computer labs and smart classrooms for an immersive learning experience.',
    highlight: 'Smart Labs',
  },
];

export default function WhyUs() {
  useScrollReveal();
  const [activeIdx, setActiveIdx] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startInterval = () => {
    intervalRef.current = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % reasons.length);
    }, 2400);
  };

  useEffect(() => {
    startInterval();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  const handleCardClick = (idx: number) => {
    setActiveIdx(idx);
    if (intervalRef.current) clearInterval(intervalRef.current);
    startInterval();
  };

  return (
    <section id="why-us" className={styles.section}>
      {/* BG */}
      <div className={styles.bgWrap}>
        <Image src="/why_us_bg.png" alt="" fill style={{ objectFit: 'cover' }} />
        <div className={styles.overlay} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={`${styles.sectionHead} fade-up`}>
          <span className="section-tag" style={{ background: 'rgba(255,255,255,0.15)', color: '#bfdbfe', borderColor: 'rgba(255,255,255,0.2)' }}>
            ⭐ Why Choose Us
          </span>
          <h2 className="section-title" style={{ color: '#fff' }}>
            The Advantage That Sets Us Apart
          </h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.7)' }}>
            Eight pillars of excellence that make us the preferred coaching choice.
          </p>
        </div>

        {/* Spotlight Card */}
        <div className={`${styles.spotlight} fade-up delay-200`}>
          <div className={styles.spotlightCard}>
            <div className={styles.spotlightEmoji}>{reasons[activeIdx].icon}</div>
            <div className={styles.spotlightBadge}>{reasons[activeIdx].highlight}</div>
            <h3 className={styles.spotlightTitle}>{reasons[activeIdx].title}</h3>
            <p className={styles.spotlightDesc}>{reasons[activeIdx].desc}</p>
          </div>

          {/* Progress bar */}
          <div className={styles.progressBar}>
            <div
              key={activeIdx}
              className={styles.progressFill}
            />
          </div>
        </div>

        {/* Cards Grid */}
        <div className={`${styles.grid} fade-up delay-300`}>
          {reasons.map((r, i) => (
            <button
              key={i}
              className={`${styles.card} ${activeIdx === i ? styles.cardActive : ''}`}
              onClick={() => handleCardClick(i)}
            >
              <span className={styles.cardIcon}>{r.icon}</span>
              <div className={styles.cardText}>
                <span className={styles.cardTitle}>{r.title}</span>
                <span className={styles.cardHighlight}>{r.highlight}</span>
              </div>
              {activeIdx === i && <span className={styles.activeCheck}>✓</span>}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
