// ═══════════════════════════════════════════════════════════════════
// LessonPDFSet — 3 demo lessons/scripts (Conflict, Parent, Limits).
// The personal output is the NVC card (separate component), so this
// printable now has only the 3 demos.
// ═══════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { TbDownload } from 'react-icons/tb';
import LessonPlanCard from '@/components/LessonPlanCard/LessonPlanCard';
import { ALL_DEMOS } from '@/data/methods';
import type { LessonBlock } from '@/data/methods';
import styles from './LessonPDFSet.module.scss';

interface PrintLesson {
  id:       string;
  titleHe:  string;
  classHe?: string;
  topicHe?: string;
  blocks:   LessonBlock[];
}

const LessonPDFSet: React.FC = () => {
  const [printing, setPrinting] = useState<string | null>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    let el = document.querySelector<HTMLElement>('.m08-print-host');
    if (!el) {
      el = document.createElement('div');
      el.className = 'm08-print-host';
      document.body.appendChild(el);
    }
    setHost(el);
  }, []);

  const lessons: PrintLesson[] = useMemo(
    () => ALL_DEMOS.map(d => ({
      id:      `demo-${d.id}`,
      titleHe: `${d.nameHe} · ${d.subjectHe}`,
      classHe: d.gradeHe,
      topicHe: d.challengeHe.split('.')[0],
      blocks:  d.lesson,
    })),
    [],
  );

  const handlePrint = (id: string) => {
    setPrinting(id);
    requestAnimationFrame(() => {
      window.print();
      setTimeout(() => setPrinting(null), 200);
    });
  };

  const currentLesson = lessons.find(l => l.id === printing);

  return (
    <section className={styles.section}>
      <span className={styles.eyebrow}>הקיט · {lessons.length} מערכים</span>
      <h2 className={styles.title}>שלושה מערכי גישור / שיחה — להוריד כ-PDF.</h2>
      <p className={styles.note}>
        כל לחיצה פותחת תיבת הדפסה. <strong>בחרו "שמור כ-PDF"</strong> כיעד.
      </p>

      <ul className={styles.grid}>
        {lessons.map(l => (
          <li key={l.id} className={styles.card}>
            <h3 className={styles.cardTitle}>{l.titleHe}</h3>
            <p className={styles.cardMeta}>
              {l.classHe}{l.topicHe ? ` · ${l.topicHe}` : ''}
            </p>
            <button
              type="button"
              className={styles.btn}
              onClick={() => handlePrint(l.id)}
            >
              <TbDownload aria-hidden /> שמרו כ-PDF
            </button>
          </li>
        ))}
      </ul>

      {host && currentLesson && createPortal(
        <div className={styles.printPage}>
          <header className={styles.printHeader}>
            <span className={styles.printTag}>BinAI · תקשורת מקרבת</span>
            <h1 className={styles.printTitle}>{currentLesson.titleHe}</h1>
            {currentLesson.classHe && (
              <p className={styles.printMeta}>{currentLesson.classHe}{currentLesson.topicHe ? ` · ${currentLesson.topicHe}` : ''}</p>
            )}
          </header>

          <LessonPlanCard titleHe="מערך השיעור" blocks={currentLesson.blocks} variant="print" />

          <footer className={styles.printFooter}>
            BinAI · שיעור 8 · אזורי ויסות
          </footer>
        </div>,
        host,
      )}
    </section>
  );
};

export default LessonPDFSet;