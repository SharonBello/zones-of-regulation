import React from 'react';
import { PROMPT_CARDS, PROMPT_CARD_BY_ID } from '@/data/promptCards';
import PromptCard from '@/components/PromptCard/PromptCard';
import styles from './PromptCardDeck.module.scss';

const PromptCardDeck: React.FC = () => {
  const poster = PROMPT_CARD_BY_ID['poster'];

  return (
    <section className={styles.section}>
      <header className={styles.head}>
        <span className={styles.eyebrow}>הקיט · חמש כרטיסיות</span>
        <h2 className={styles.title}>חמש כרטיסיות פרומפט — לרגעי בנייה.</h2>
        <p className={styles.lede}>
          לכל כרטיסייה — סוג רגע ביצירה של ערכת הוויסות. שלוש מהן יקבלו הדגמה
          מלאה בחלק הבא בלשוניות. את הראשונה — נצלול אליה עכשיו.
        </p>
      </header>

      <ul className={styles.deck}>
        {PROMPT_CARDS.map(c => (
          <li key={c.id} className={styles.deckItem}>
            <span className={styles.deckNum}>{c.number}</span>
            <div className={styles.deckBody}>
              <h3 className={styles.deckName}>{c.nameHe}</h3>
              <p className={styles.deckTag}>{c.taglineHe}</p>
              <p className={styles.deckWhen}>{c.whenToUseHe}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className={styles.full}>
        <span className={styles.fullEyebrow}>כרטיסייה 01 · במלואה</span>
        <PromptCard
          prompt={{
            roleHe: poster.roleHe,
            contextHe: poster.contextHe,
            taskHe: poster.taskHe,
            constraintsHe: poster.constraintsHe,
          }}
          nameHe={poster.nameHe}
          exampleHe={poster.exampleHe}
        />
      </div>

      <p className={styles.bridge}>
        בחלק הבא — שלוש הסיטואציות. בלשוניות.
      </p>
    </section>
  );
};

export default PromptCardDeck;