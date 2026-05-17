'use client';
import Image from 'next/image';
import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './Gallery.module.css';

const images = [
  { src: '/gallery_classroom.png', title: 'Computer Lab', desc: 'State-of-the-art computer lab facility' },
  { src: '/gallery_students.png', title: 'Collaborative Learning', desc: 'Students working together on projects' },
  { src: '/gallery_teacher.png', title: 'Expert Instruction', desc: 'Engaging classroom sessions with expert guidance' },
];

export default function Gallery() {
  useScrollReveal();
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className={`section-padding ${styles.section}`}>
      <div className="container">
        <div className={`${styles.head} fade-up`}>
          <span className="section-tag">📸 Our Space</span>
          <h2 className="section-title">Our Learning Environment</h2>
          <p className="section-subtitle">
            A modern, fully-equipped space designed for practical technical education.
          </p>
        </div>

        <div className={styles.grid}>
          {images.map((img, i) => (
            <div
              key={i}
              className={`${styles.imgCard} fade-up`}
              style={{ transitionDelay: `${i * 0.12}s` }}
              onClick={() => setLightbox(i)}
            >
              <div className={styles.imgWrap}>
                <Image
                  src={img.src}
                  alt={img.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className={styles.imgOverlay}>
                  <span className={styles.zoomIcon}>🔍</span>
                </div>
              </div>
              <div className={styles.imgCaption}>
                <h4>{img.title}</h4>
                <p>{img.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className={styles.lightbox} onClick={() => setLightbox(null)}>
          <button className={styles.closeBtn} onClick={() => setLightbox(null)}>✕</button>
          <div className={styles.lightboxImg} onClick={e => e.stopPropagation()}>
            <Image
              src={images[lightbox].src}
              alt={images[lightbox].title}
              fill
              style={{ objectFit: 'contain' }}
            />
          </div>
          <p className={styles.lightboxCaption}>{images[lightbox].title}</p>
          <button
            className={styles.prevBtn}
            onClick={e => { e.stopPropagation(); setLightbox((lightbox - 1 + images.length) % images.length); }}
          >‹</button>
          <button
            className={styles.nextBtn}
            onClick={e => { e.stopPropagation(); setLightbox((lightbox + 1) % images.length); }}
          >›</button>
        </div>
      )}
    </section>
  );
}
