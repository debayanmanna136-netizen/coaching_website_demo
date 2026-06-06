'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import styles from './Hero.module.css';

const stats = [
  { value: '500+', label: 'Students Taught' },
  { value: '15+', label: 'Years Experience' },
  { value: '98%', label: 'Success Rate' },
  { value: '9', label: 'Courses Offered' },
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      el.style.setProperty('--rx', `${y}deg`);
      el.style.setProperty('--ry', `${x}deg`);
    };
    el.addEventListener('mousemove', onMouseMove);
    return () => el.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <section className={styles.hero} id="home" ref={heroRef}>
      {/* Background Image with overlay */}
      <div className={styles.bgWrap}>
        <Image
          src="/hero_bg.png"
          alt="Coaching classroom"
          fill
          style={{ objectFit: 'cover' }}
          priority
          quality={85}
        />
        <div className={styles.overlay} />
      </div>

      {/* Floating orbs */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />

      <div className={`${styles.content} container`}>
        <div className={styles.textCol}>
          <div className={`${styles.badge} fade-up`}>
            <span className={styles.badgeDot} />
            Now Enrolling for 2025–26
          </div>

          <h1 className={`${styles.headline} fade-up delay-100`}>
            Expert Coaching for
            <br />
            <span className={styles.highlight}>Computer Science</span>
            <br />
            & Technical Subjects
          </h1>

          <p className={`${styles.subtext} fade-up delay-200`}>
            From Class VII to Undergraduate — structured coaching that builds conceptual clarity,
            practical programming skills, and exam-ready confidence under expert guidance.
          </p>

          <div className={`${styles.actions} fade-up delay-300`}>
            <a href="#courses" className="btn-primary">
              Explore Courses <span>→</span>
            </a>
            <a href="#contact" className="btn-white">
              Contact Now
            </a>
          </div>
        </div>

        {/* Stats Row */}
        <div className={`${styles.statsRow} fade-up delay-400`}>
          {stats.map((s, i) => (
            <div key={i} className={styles.statCard}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}
