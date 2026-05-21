// ═══════════════════════════════════════════════════════════════════
// PersonalPosterPrintable — A4 LANDSCAPE poster, 4 zone columns,
// each with: colored band, zone name, 3 signs, 2 tools.
// Same print-portal pattern as M07.
// ═══════════════════════════════════════════════════════════════════
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { TbDownload } from 'react-icons/tb';
import { ZONES } from '@/data/zones';
import { useProgressCtx } from '@/components/ModuleShell/ModuleProgressContext';
import type { ZoneId } from '@/types/module.types';
import styles from './PersonalPosterPrintable.module.scss';

interface ZonePoster {
  signs: string[];
  tools: string[];
}
type PosterData = Record<ZoneId, ZonePoster>;

const KEY_POSTER = 'binai.m08.poster.v1';

function defaultPoster(): PosterData {
  const d: Partial<PosterData> = {};
  ZONES.forEach(z => {
    d[z.id] = {
      signs: z.signsHe.slice(0, 3),
      tools: z.tools.slice(0, 2).map(t => t.nameHe),
    };
  });
  return d as PosterData;
}

function loadPoster(): PosterData {
  try {
    const raw = localStorage.getItem(KEY_POSTER);
    if (raw) return JSON.parse(raw);
  } catch { /* noop */ }
  return defaultPoster();
}

const PersonalPosterPrintable: React.FC = () => {
  const { progress } = useProgressCtx();
  const [printing, setPrinting] = useState(false);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [poster, setPoster] = useState<PosterData>(() => loadPoster());

  useEffect(() => {
    let el = document.querySelector<HTMLElement>('.m08-print-host');
    if (!el) {
      el = document.createElement('div');
      el.className = 'm08-print-host';
      document.body.appendChild(el);
    }
    setHost(el);
    setPoster(loadPoster());
  }, []);

  const handlePrint = () => {
    setPoster(loadPoster());
    setPrinting(true);
    requestAnimationFrame(() => {
      window.print();
      setTimeout(() => setPrinting(false), 200);
    });
  };

  const topic = progress.customTopic;
  const classLine = topic ? `${topic.subject} · כיתה ${topic.grade}` : '';

  return (
    <section className={styles.section}>
      <span className={styles.eyebrow}>הפוסטר שלכם · להדפסה</span>
      <h2 className={styles.title}>הפוסטר לכיתה — A4 רוחב, 4 אזורים.</h2>
      <p className={styles.note}>
        <strong>הדפיסו על נייר A4 כיוון אופקי</strong>, או הגדילו לA3 לקיר.
        תלו במקום שגלוי לתלמידים — לא רק לכם. הם ילמדו להצביע על האזור שלהם.
      </p>

      <button type="button" className={styles.btn} onClick={handlePrint}>
        <TbDownload aria-hidden /> שמרו את הפוסטר כ-PDF
      </button>

      {host && printing && createPortal(
        <div className={styles.printPage}>
          <header className={styles.printHeader}>
            <span className={styles.printTag}>BinAI · אזורי ויסות</span>
            <h1 className={styles.printTitle}>איפה אנחנו עכשיו?</h1>
            {classLine && <span className={styles.printClass}>{classLine}</span>}
          </header>

          <div className={styles.zoneGrid}>
            {ZONES.map(z => {
              const data = poster[z.id];
              return (
                <article
                  key={z.id}
                  className={[styles.zoneCol, styles[`zoneCol--${z.colorName}`]].join(' ')}
                >
                  <div
                    className={styles.zoneBand}
                    style={{ background: z.colorHex }}
                  />
                  <div className={styles.zoneBody}>
                    <h2 className={styles.zoneName} style={{ color: z.colorHex }}>{z.nameHe}</h2>
                    <p className={styles.zoneShort}>{z.shortHe}</p>

                    <h3 className={styles.subHead}>איך זה נראה</h3>
                    <ul className={styles.signs}>
                      {data.signs.map((s, i) => (
                        <li key={i}>{s || '—'}</li>
                      ))}
                    </ul>

                    <h3 className={styles.subHead}>מה עוזר</h3>
                    <ul className={styles.tools}>
                      {data.tools.map((t, i) => (
                        <li key={i}>{t || '—'}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          <footer className={styles.printFooter}>
            BinAI · שיעור 8 · אזורי ויסות · ערכה לכיתה
          </footer>
        </div>,
        host,
      )}
    </section>
  );
};

export default PersonalPosterPrintable;