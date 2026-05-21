// ═══════════════════════════════════════════════════════════════════
// SelfZoneMap — Phase 1. Teacher picks 1 of 4 zones for themselves
// right now + writes why. All 4 zone colors visible.
// ═══════════════════════════════════════════════════════════════════
import React, { useEffect, useState } from 'react';
import { ZONES } from '@/data/zones';
import type { ZoneId } from '@/types/module.types';
import styles from './SelfZoneMap.module.scss';

const KEY_ZONE = 'binai.m08.self.zone.v1';
const KEY_WHY  = 'binai.m08.self.why.v1';

function load(key: string): string {
  try { return localStorage.getItem(key) ?? ''; } catch { return ''; }
}
function save(key: string, value: string): void {
  try { localStorage.setItem(key, value); } catch { /* noop */ }
}

const SelfZoneMap: React.FC = () => {
  const [zone, setZone] = useState<ZoneId | ''>(() => load(KEY_ZONE) as ZoneId | '');
  const [why,  setWhy]  = useState<string>(() => load(KEY_WHY));

  useEffect(() => { save(KEY_ZONE, zone); }, [zone]);
  useEffect(() => { save(KEY_WHY,  why); },  [why]);

  return (
    <section className={styles.section}>
      <header className={styles.head}>
        <span className={styles.eyebrow}>שלב 1 · אני · 5 דקות</span>
        <h3 className={styles.title}>אני <em>עכשיו</em>. לא בבוקר. לא לפני שבוע.</h3>
        <p className={styles.hint}>
          לחצו על האזור שבו אתם נמצאים <strong>הרגע</strong>. ולמה. אין תשובה לא
          נכונה — הכי לא נכון זה לעקוף.
        </p>
      </header>

      <div className={styles.zones}>
        {ZONES.map(z => {
          const isActive = zone === z.id;
          return (
            <button
              key={z.id}
              type="button"
              className={[styles.zoneBtn, styles[`zoneBtn--${z.colorName}`], isActive && styles.zoneBtnActive].filter(Boolean).join(' ')}
              onClick={() => setZone(z.id)}
              aria-pressed={isActive}
            >
              <span className={styles.zoneName}>{z.nameHe}</span>
              <span className={styles.zoneShort}>{z.shortHe}</span>
            </button>
          );
        })}
      </div>

      {zone && (
        <label className={styles.whyField}>
          <span className={styles.whyLabel}>למה? משפט אחד.</span>
          <textarea
            className={styles.whyTextarea}
            value={why}
            onChange={e => setWhy(e.target.value)}
            placeholder="בגלל ש... היום קרה... חזרתי מ..."
            rows={3}
          />
        </label>
      )}
    </section>
  );
};

export default SelfZoneMap;