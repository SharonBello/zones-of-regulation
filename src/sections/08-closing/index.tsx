// ═══════════════════════════════════════════════════════════════════
// Section 08 — סיכום (15 min)
//   - Closing hero (stats: 1 poster · 12 tools · 3 demos · 5 prompts)
//   - PersonalPosterPrintable (NEW)
//   - PersonalToolDeckPrintable (NEW)
//   - LessonPDFSet (3 demos)
//   - PromptCardsPrintable (5 cards)
//   - Commitment + complete button
// ═══════════════════════════════════════════════════════════════════
import React, { useEffect, useState } from 'react';
import SectionShell from '@/components/SectionShell/SectionShell';
import { useProgressCtx } from '@/components/ModuleShell/ModuleProgressContext';
import ClosingHero from './ClosingHero';
import PersonalPosterPrintable from './PersonalPosterPrintable';
import PersonalToolDeckPrintable from './PersonalToolDeckPrintable';
import LessonPDFSet from './LessonPDFSet';
import PromptCardsPrintable from './PromptCardsPrintable';
import styles from './index.module.scss';

const KEY_COMMIT = 'binai.m08.commit.v1';

function loadCommit(): string {
  try { return localStorage.getItem(KEY_COMMIT) ?? ''; } catch { return ''; }
}
function saveCommit(value: string): void {
  try { localStorage.setItem(KEY_COMMIT, value); } catch { /* noop */ }
}

const ClosingSection: React.FC = () => {
  const { complete } = useProgressCtx();
  const [commit, setCommit] = useState<string>(() => loadCommit());
  const [done, setDone] = useState(false);

  useEffect(() => { saveCommit(commit); }, [commit]);

  const handleComplete = () => {
    complete('closing');
    setDone(true);
  };

  return (
    <SectionShell id="closing">
      <ClosingHero />
      <PersonalPosterPrintable />
      <PersonalToolDeckPrintable />
      <LessonPDFSet />
      <PromptCardsPrintable />

      <section className={styles.commit}>
        <span className={styles.eyebrow}>שיחה אחת · השבוע</span>
        <h2 className={styles.title}>
          איזה תלמיד תזכרו <em>השבוע</em> לזהות לפי אזור — לפני שאתם מגיבים?
        </h2>
        <p className={styles.lede}>
          לא הכל הכיתה. תלמיד אחד. ערכה אחת על הקיר. כתבו את הצעד הראשון —
          סיכוי גבוה יותר שזה יקרה.
        </p>
        <textarea
          className={styles.textarea}
          value={commit}
          onChange={e => setCommit(e.target.value)}
          placeholder="ביום שני, אחרי השיעור השני, אתעצור 30 שניות מול נועה — אבחין באיזה אזור היא — לפני שאני מבקשת..."
          rows={4}
        />

        <button
          type="button"
          className={styles.completeBtn}
          onClick={handleComplete}
          disabled={done || commit.trim().length < 10}
        >
          {done ? 'סומן כהושלם ✓' : 'סיימתי את ההשתלמות'}
        </button>

        {done && (
          <p className={styles.thanks}>
            תודה שלמדתם איתנו. הפוסטר, כרטיסי הכלים, השיעורים והכרטיסיות —
            שמורים אצלכם. חזרו לכאן בכל זמן.
          </p>
        )}
      </section>
    </SectionShell>
  );
};

export default ClosingSection;