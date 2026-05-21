// ═══════════════════════════════════════════════════════════════════
// Section 07 — ערכת הוויסות לכיתה שלכם (30 min)
//
// Two artifacts, built sequentially:
//   - Poster (4 zones × their signs+tools for THIS class)
//   - Tool deck (4 cards, one per zone, with the teacher's tools)
//
// Both printed in §8.
// ═══════════════════════════════════════════════════════════════════
import React from 'react';
import SectionShell from '@/components/SectionShell/SectionShell';
import { useProgressCtx } from '@/components/ModuleShell/ModuleProgressContext';
import PersonalPosterComposer from './PersonalPosterComposer';
import PersonalToolsComposer from './PersonalToolsComposer';
import styles from './index.module.scss';

const PersonalSection: React.FC = () => {
  const { progress } = useProgressCtx();
  const topic = progress.customTopic;

  return (
    <SectionShell id="personal">
      <header className={styles.head}>
        <span className={styles.eyebrow}>החלק שלכם · 30 דקות</span>
        <h2 className={styles.title}>ערכת הוויסות לכיתה שלכם — שני חלקים.</h2>
        <p className={styles.lede}>
          הזרמנו את ברירת המחדל מהזונות. <em>שנו, השלימו, או החליפו</em> את מה
          שלא מתאים לכיתה שלכם. הצד הימני של כל קומפוזר מציג איך הפריט ייראה
          כשתדפיסו אותו בחלק הבא.
        </p>
      </header>

      {!topic && (
        <p className={styles.warn}>
          חסרים פרטי הכיתה. חזרו לחלק 4 (הפסקה) ומלאו את הטופס.
        </p>
      )}

      {topic && (
        <>
          <PersonalPosterComposer topic={topic} />
          <PersonalToolsComposer topic={topic} />
        </>
      )}
    </SectionShell>
  );
};

export default PersonalSection;