import React from 'react';
import styles from './PersonalReframe.module.scss';

const MOMENTS: string[] = [
  'מתי אמרתם בלב "היום הוא לא ילמד כלום" — וצדקתם?',
  'מתי החלפתם תוכנית שיעור באמצע כי הרגשתם שהכיתה "לא שם"?',
  'מתי הצעתם לתלמיד "בוא צא רגע למים" — בדיוק כי ידעתם שהוא צריך הפסקה?',
  'מתי החלטתם שלא להעלות סוגיה משמעתית — כי ראיתם שזה לא הרגע?',
];

const PersonalReframe: React.FC = () => (
  <section className={styles.section}>
    <header className={styles.head}>
      <span className={styles.eyebrow}>אתם כבר עושים את זה</span>
      <h2 className={styles.title}>
        אתם <em>כבר</em> מאבחנים אזורים. רק בלי השם.
      </h2>
      <p className={styles.lede}>
        מורים טובים מבחינים באזור של תלמיד תוך 3 שניות מהכניסה לכיתה. הם פשוט
        לא קוראים לזה "אזור". הזונות אינן <em>שיטה חדשה</em> — הן שם לאינטואיציה
        שיש לכם, שמתורגמת לערכת כלים שאפשר להעביר.
      </p>
    </header>

    <ul className={styles.moments}>
      {MOMENTS.map((m, i) => (
        <li key={i} className={styles.moment}>
          <span className={styles.dot} aria-hidden />
          <span>{m}</span>
        </li>
      ))}
    </ul>

    <div className={styles.bridge}>
      <hr className={styles.rule} aria-hidden />
      <p className={styles.bridgeText}>
        כל אלה — אבחון של אזור. ההשתלמות הזאת לא מלמדת אתכם להבחין —
        <strong> אתם כבר מבחינים</strong>. היא מלמדת אותכם לתת לזה שם משותף עם
        התלמידים, ולבנות ערכת כלים שלא תצטרכו לחזור עליה בכל פעם.
      </p>
      <p className={styles.bridgeNext}>
        בחלק הבא — תרגיל קצר. קודם אתם, אחר כך התלמידים. הסדר חשוב.
      </p>
    </div>
  </section>
);

export default PersonalReframe;