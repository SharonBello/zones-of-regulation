import React from 'react';
import styles from './ApplicationsIntro.module.scss';

const ApplicationsIntro: React.FC = () => (
  <section className={styles.section}>
    <span className={styles.eyebrow}>שלוש שיטות · בלשוניות</span>
    <h2 className={styles.title}>איך זה עובד בשלושת היישומים הקלאסיים.</h2>
    <p className={styles.lede}>
      כל יישום — אתגר אמיתי, פרומפט מלא, פלט AI, ושיעור או תסריט שיצאו ממנו.
      לחצו על לשונית לעבור — אפשר לחזור בין השלוש בכל זמן.
    </p>
  </section>
);

export default ApplicationsIntro;