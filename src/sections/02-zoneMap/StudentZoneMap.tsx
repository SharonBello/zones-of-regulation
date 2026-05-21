// ═══════════════════════════════════════════════════════════════════
// StudentZoneMap — Phase 2. 5 students, each gets a zone.
// Uses a compact row layout: name input + 4 small zone dots.
// ═══════════════════════════════════════════════════════════════════
import React, { useEffect, useState } from 'react';
import { ZONES } from '@/data/zones';
import type { ZoneId } from '@/types/module.types';
import styles from './StudentZoneMap.module.scss';

const KEY = 'binai.m08.students.v1';

interface StudentRow {
  name: string;
  zone: ZoneId | '';
}

function load(): StudentRow[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* noop */ }
  return [
    { name: '', zone: '' },
    { name: '', zone: '' },
    { name: '', zone: '' },
    { name: '', zone: '' },
    { name: '', zone: '' },
  ];
}
function save(rows: StudentRow[]): void {
  try { localStorage.setItem(KEY, JSON.stringify(rows)); } catch { /* noop */ }
}

const StudentZoneMap: React.FC = () => {
  const [rows, setRows] = useState<StudentRow[]>(() => load());

  useEffect(() => { save(rows); }, [rows]);

  const updateRow = (idx: number, patch: Partial<StudentRow>) => {
    setRows(prev => prev.map((r, i) => i === idx ? { ...r, ...patch } : r));
  };

  return (
    <section className={styles.section}>
      <header className={styles.head}>
        <span className={styles.eyebrow}>שלב 2 · התלמידים · 10 דקות</span>
        <h3 className={styles.title}>חמישה תלמידים. שם פרטי או קוד. אזור.</h3>
        <p className={styles.hint}>
          לא לחשוב יותר מ-30 שניות לכל אחד. <strong>האינטואיציה הראשונה</strong> שלכם
          היא המידע. אם אתם נתקעים — דלגו. הדפוס יעלה גם בלי 5 מלאים.
        </p>
      </header>

      <ul className={styles.rows}>
        {rows.map((r, i) => (
          <li key={i} className={styles.row}>
            <span className={styles.rowNum}>{i + 1}</span>
            <input
              type="text"
              className={styles.nameInput}
              value={r.name}
              onChange={e => updateRow(i, { name: e.target.value })}
              placeholder={`תלמיד ${i + 1} (שם / קוד)`}
            />
            <div className={styles.dots}>
              {ZONES.map(z => {
                const active = r.zone === z.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    className={[styles.dot, styles[`dot--${z.colorName}`], active && styles.dotActive].filter(Boolean).join(' ')}
                    onClick={() => updateRow(i, { zone: z.id })}
                    aria-label={`${r.name || `תלמיד ${i + 1}`} — ${z.nameHe}`}
                    title={z.nameHe}
                  />
                );
              })}
            </div>
            <span className={styles.zoneLabel}>
              {r.zone ? ZONES.find(z => z.id === r.zone)?.shortHe : '—'}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default StudentZoneMap;