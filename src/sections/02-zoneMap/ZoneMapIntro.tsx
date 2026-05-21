import React from 'react';
import styles from './ZoneMapIntro.module.scss';

const ZoneMapIntro: React.FC = () => (
  <section className={styles.section}>
    <span className={styles.eyebrow}>תרגיל חי · ⌗ 1</span>
    <h2 className={styles.title}>
      קודם אתם. <em>אחר כך הם</em>. הסדר חשוב.
    </h2>
    <p className={styles.lede}>
      לא תוכלו לזהות את האזור של תלמיד אם לא תזהו את שלכם. בחמש הדקות הבאות
      תצביעו את עצמכם באחד מארבעת האזורים — ותסבירו למה. אחר כך תמפו חמישה
      תלמידים מהשבוע האחרון.
    </p>

    <ol className={styles.steps}>
      <li><span>שלב 1 · 5 דק׳</span> איפה אני <em>עכשיו</em>?</li>
      <li><span>שלב 2 · 10 דק׳</span> חמישה תלמידים. אזור לכל אחד. בלי לחשוב יותר מ-30 שניות.</li>
      <li><span>שלב 3 · 5 דק׳</span> מה הדפוס שעולה?</li>
    </ol>
  </section>
);

export default ZoneMapIntro;