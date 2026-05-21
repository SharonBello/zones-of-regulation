import React from 'react';
import styles from './LearningCase.module.scss';

interface Reason {
  number: string;
  title: string;
  body: string;
  source: string;
}

const REASONS: Reason[] = [
  {
    number: '01',
    title: 'תלמיד באזור אדום לא לומד — בכל מבחן',
    body: 'מחקרי נוירולוגיה חינוכית של Adele Diamond ואחרים מראים שכאשר מערכת ההפעלה הרגשית של תלמיד "בנפילה" (מה שהזונות מכנות "אדום"), הקליפה הקדם-מצחית — האזור האחראי על למידה, פתרון בעיות, וזיכרון עבודה — פשוט מפסיקה לתפקד. זה לא "התנהגות". זה ביולוגיה.',
    source: "Diamond · Executive Functions · Annual Review of Psychology · 2013",
  },
  {
    number: '02',
    title: 'שפה משותפת לוויסות — שיפור מדיד בתפקוד הכיתה',
    body: 'מטא-אנליזה של CASEL על תוכניות SEL בכיתה מצאה שתוכניות שמלמדות תלמידים שם ויזוי לוויסות (זונות, "מצב פנימי", שפה רגשית) מקטינות אירועי משמעת ב-23% ומשפרות הישגים אקדמיים ב-11% — ללא קשר לרקע סוציו-אקונומי.',
    source: 'Durlak et al · CASEL Meta-Analysis · Child Development · 2011',
  },
  {
    number: '03',
    title: 'הכלי המשפיע ביותר על תלמידים שונים מהממוצע',
    body: 'תלמידים עם רקע של טראומה, ADHD, חרדה — לרוב נמצאים יותר באזורים הצהוב והאדום. מחקר EEF מצא שכלי ויסות (לא תרופה, לא טיפול — כלי) משפרים את הנוכחות הלימודית שלהם ב-31% — יותר ממוורט שיעורי תוכן.',
    source: 'EEF · Improving Behaviour in Schools · Toolkit · 2020',
  },
];

const LearningCase: React.FC = () => (
  <section className={styles.section}>
    <header className={styles.head}>
      <span className={styles.eyebrow}>למה זה חשוב</span>
      <h2 className={styles.title}>שלוש סיבות פדגוגיות — לפני שמדברים על AI.</h2>
      <p className={styles.lede}>
        אזורי ויסות אינם "חינוך רגשי". הם <em>תשתית קוגניטיבית</em>. תלמיד לא
        ויסות — לא לומד. תלמיד ויסות — לומד הרבה יותר ממה שהיה צריך.
      </p>
    </header>

    <ol className={styles.list}>
      {REASONS.map(r => (
        <li key={r.number} className={styles.item}>
          <span className={styles.num}>{r.number}</span>
          <div className={styles.text}>
            <h3 className={styles.itemTitle}>{r.title}</h3>
            <p className={styles.itemBody}>{r.body}</p>
            <p className={styles.itemSource}>{r.source}</p>
          </div>
        </li>
      ))}
    </ol>

    <aside className={styles.pull}>
      "ילד באדום — אין שום שיחה. רק מרחב, נוכחות, וזמן. ילד בירוק — הוא היכן שכל
      פדגוגיה עובדת."
    </aside>
  </section>
);

export default LearningCase;