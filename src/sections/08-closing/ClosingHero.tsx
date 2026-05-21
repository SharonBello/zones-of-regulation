// ═══════════════════════════════════════════════════════════════════
// ClosingHero — opens §8. Highlights both artifacts.
// ═══════════════════════════════════════════════════════════════════
import React from 'react';
import styles from './ClosingHero.module.scss';

const STATS = [
  { value: '1',  labelHe: 'פוסטר לכיתה' },
  { value: '12', labelHe: 'כרטיסי כלים' },
  { value: '3',  labelHe: 'דמואים מוכנים' },
  { value: '5',  labelHe: 'כרטיסיות פרומפט' },
];

const ClosingHero: React.FC = () => (
  <section className={styles.section}>
    <span className={styles.eyebrow}>סיכום</span>
    <h2 className={styles.title}>הכרזת הוויסות שלכם — מוכנה להדפסה.</h2>
    <p className={styles.lede}>
      שתי הערכות שלכם — <em>הפוסטר לקיר</em> ו<em>כרטיסי הכלים</em> — שתי הקבצים
      הראשונים להוריד. שניהם נבנו בעיצוב אחיד עם המקצוע והכיתה שלכם.
    </p>

    <dl className={styles.stats}>
      {STATS.map(s => (
        <div key={s.labelHe} className={styles.stat}>
          <dt className={styles.statValue}>{s.value}</dt>
          <dd className={styles.statLabel}>{s.labelHe}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default ClosingHero;