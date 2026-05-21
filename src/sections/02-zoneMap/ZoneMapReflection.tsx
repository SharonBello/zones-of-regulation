// ═══════════════════════════════════════════════════════════════════
// ZoneMapReflection — Phase 3. Shows the distribution and prompts
// for what pattern emerged.
// ═══════════════════════════════════════════════════════════════════
import React, { useEffect, useState } from 'react';
import { ZONES } from '@/data/zones';
import type { ZoneId } from '@/types/module.types';
import styles from './ZoneMapReflection.module.scss';

const KEY_STUDENTS = 'binai.m08.students.v1';
const KEY_NOTICED  = 'binai.m08.noticed.v1';

interface StudentRow { name: string; zone: ZoneId | ''; }

function loadStudents(): StudentRow[] {
  try {
    const raw = localStorage.getItem(KEY_STUDENTS);
    if (raw) return JSON.parse(raw);
  } catch { /* noop */ }
  return [];
}
function loadStr(key: string): string {
  try { return localStorage.getItem(key) ?? ''; } catch { return ''; }
}
function saveStr(key: string, value: string): void {
  try { localStorage.setItem(key, value); } catch { /* noop */ }
}

const ZoneMapReflection: React.FC = () => {
  const [noticed, setNoticed] = useState<string>(() => loadStr(KEY_NOTICED));
  const [counts, setCounts]   = useState<Record<string, number>>({});

  useEffect(() => { saveStr(KEY_NOTICED, noticed); }, [noticed]);

  // Poll localStorage so counts update as the teacher fills in the
  // StudentZoneMap above.
  useEffect(() => {
    const recount = () => {
      const rows = loadStudents();
      const c: Record<string, number> = { blue: 0, green: 0, yellow: 0, red: 0 };
      rows.forEach(r => { if (r.zone) c[r.zone]++; });
      setCounts(c);
    };
    recount();
    const id = setInterval(recount, 500);
    return () => clearInterval(id);
  }, []);

  const total = (counts.blue || 0) + (counts.green || 0) + (counts.yellow || 0) + (counts.red || 0);

  return (
    <section className={styles.section}>
      <header className={styles.head}>
        <span className={styles.eyebrow}>שלב 3 · הדפוס · 5 דקות</span>
        <h3 className={styles.title}>מה אתם רואים?</h3>
      </header>

      {total === 0 ? (
        <p className={styles.empty}>
          מלאו את חמשת התלמידים למעלה — הדפוס יופיע פה.
        </p>
      ) : (
        <>
          <div className={styles.dist}>
            {ZONES.map(z => {
              const n = counts[z.id] || 0;
              const pct = total > 0 ? Math.round((n / total) * 100) : 0;
              return (
                <div key={z.id} className={styles.distRow}>
                  <span className={styles.distLabel}>{z.shortHe}</span>
                  <div className={styles.barTrack}>
                    <div
                      className={[styles.barFill, styles[`barFill--${z.colorName}`]].join(' ')}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className={styles.distCount}>{n} / {total}</span>
                </div>
              );
            })}
          </div>

          <label className={styles.noticedField}>
            <span className={styles.noticedLabel}>מה אני רואה בדפוס הזה? משפט אחד.</span>
            <textarea
              className={styles.noticedTextarea}
              value={noticed}
              onChange={e => setNoticed(e.target.value)}
              placeholder="רוב הכיתה בצהוב... התלמיד שאני הכי דואג לו בכחול... החזק שלי באדום השבוע, וזה לא רגיל לו..."
              rows={3}
            />
          </label>

          <aside className={styles.takeaway}>
            <p>
              <strong>שלוש תובנות שכמעט תמיד עולות:</strong>
            </p>
            <ul>
              <li>רוב הכיתה לא בירוק. <em>זה לא חריג</em> — זה ההתחלה של היום שלכם.</li>
              <li>תלמיד אחד באזור שאתם לא ציפיתם — תפנו לזה בחלק 7.</li>
              <li>חוסר ויסות בכיתה הוא <em>לא בעיה של ילדים</em>. הוא תוצאה של מציאות שלא תוכלו לשנות — מה שכן תוכלו, הוא ערכת הכלים.</li>
            </ul>
          </aside>
        </>
      )}
    </section>
  );
};

export default ZoneMapReflection;