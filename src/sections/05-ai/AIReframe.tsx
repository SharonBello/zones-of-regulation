import React from 'react';
import styles from './AIReframe.module.scss';

const CANNOT = [
  'איזה תלמיד באמת נמצא היום באיזה אזור (רק אתם רואים)',
  'את ההיסטוריה האישית של כל ילד — מה גורם לו להיכנס לאדום',
  'את התרבות של הכיתה — מה "מקובל" בהפסקה',
  'מתי "אני מתוסכל" של תלמיד הוא אמיתי ומתי הוא משחק',
  'את האנרגיה בחדר עכשיו — היא תמיד נוכחת רק שם',
];

const CAN = [
  'לייצר ערכת כלי ויסות שמותאמת לגיל, למרחב, ולמאפייני הכיתה',
  'לכתוב טקסט לפוסטר עם 4 אזורים — בשפה שתלמיד בכיתה ז יבין',
  'לתת לכם 3 משפטים ספציפיים לכל אזור — מה לומר, מה לא',
  'להציע 3 שיטות מיפוי כיתה — של 60 שניות, לסיום שיעור',
  'לעזור לכם להציג להורה את האזור שילדם נמצא בו, בלי להפעיל הגנה',
];

const AIReframe: React.FC = () => (
  <section className={styles.section}>
    <header className={styles.head}>
      <span className={styles.eyebrow}>עכשיו AI נכנס</span>
      <h2 className={styles.title}>
        הוא לא <em>יסדיר במקומכם</em>. הוא יבנה לכם את <em>הערכה</em> — בזמן שאין לכם.
      </h2>
      <p className={styles.lede}>
        כל הזיהוי, הריאקציה, וההחזקה של הכיתה — שלכם. AI נכנס בנקודה אחת:
        <em> ההכנה</em>. שעות שאין לכם, כדי לחשוב על 20 כלים, על 4 גרסאות של
        אותו פוסטר, על מה לומר בכל אזור — האלה הופכות לדקות.
      </p>
    </header>

    <div className={styles.split}>
      <div className={styles.col}>
        <span className={styles.colTag}>AI לא ידע</span>
        <ul className={styles.list}>
          {CANNOT.map((t, i) => <li key={i}>{t}</li>)}
        </ul>
        <p className={styles.colCoda}>
          לכן <strong>הזיהוי תמיד שלכם</strong>. AI מציע — אתם בוחרים מה מתאים
          לכיתה שלכם, היום.
        </p>
      </div>

      <div className={styles.divider} aria-hidden />

      <div className={styles.col}>
        <span className={[styles.colTag, styles.colTagAccent].join(' ')}>AI יעזור עם</span>
        <ul className={styles.list}>
          {CAN.map((t, i) => <li key={i}>{t}</li>)}
        </ul>
        <p className={styles.colCoda}>
          <strong>הצוואר הצר בוויסות בכיתה</strong> אינו הידע — הוא <em>הזמן להכין</em>.
          בדיוק שם AI הופך את ערכת הוויסות לאפשרית.
        </p>
      </div>
    </div>
  </section>
);

export default AIReframe;