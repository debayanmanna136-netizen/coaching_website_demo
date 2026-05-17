'use client';
import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './FAQ.module.css';

const faqs = [
  {
    q: 'Do you offer trial classes?',
    a: 'Yes, we offer a free demo class for all our courses so you can experience our teaching methodology before enrolling.',
  },
  {
    q: 'What is the batch size?',
    a: 'We keep our batches small, with a maximum of 12 students per batch, to ensure individual attention and effective learning.',
  },
  {
    q: 'Do you provide study materials?',
    a: 'Absolutely. We provide comprehensive notes, practical assignment sheets, and previous year question papers for board exam preparation.',
  },
  {
    q: 'Are online classes available?',
    a: 'While we emphasize hands-on offline learning, we do offer online hybrid options for certain degree-level courses.',
  },
  {
    q: 'How do you track student progress?',
    a: 'We conduct regular tests, practical assessments, and provide monthly progress reports to parents to track academic growth.',
  },
];

export default function FAQ() {
  useScrollReveal();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className={`section-padding ${styles.section}`}>
      <div className="container">
        <div className={styles.inner}>
          <div className={`${styles.textContent} fade-right`}>
            <span className="section-tag">❓ FAQ</span>
            <h2 className="section-title">Common Questions</h2>
            <p className="section-subtitle">
              Everything you need to know about our courses, methodology, and enrollment process.
            </p>
            <div className={styles.supportBox}>
              <h4>Still have questions?</h4>
              <p>Contact our support team directly.</p>
              <a href="#contact" className="btn-secondary">Get in Touch</a>
            </div>
          </div>

          <div className={`${styles.accordion} fade-left delay-200`}>
            {faqs.map((faq, i) => {
              const isOpen = openIdx === i;
              return (
                <div key={i} className={`${styles.item} ${isOpen ? styles.open : ''}`}>
                  <button className={styles.question} onClick={() => toggle(i)}>
                    <span className={styles.qText}>{faq.q}</span>
                    <span className={styles.chevron}>↓</span>
                  </button>
                  <div className={styles.answerWrapper} style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                    <div className={styles.answerInner}>
                      <p className={styles.answerText}>{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
