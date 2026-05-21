// ═══════════════════════════════════════════════════════════════════
// PersonalToolDeckPrintable — 4 pages (one per zone), each showing
// that zone's tool cards. The teacher can cut along the borders, or
// keep one full page per zone clipped to a binder.
// ═══════════════════════════════════════════════════════════════════
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { TbDownload } from 'react-icons/tb';
import { ZONES } from '@/data/zones';
import { useProgressCtx } from '@/components/ModuleShell/ModuleProgressContext';
import type { ZoneId, ToolCard } from '@/types/module.types';
import styles from './PersonalToolDeckPrintable.module.scss';

type ToolsData = Record<ZoneId, ToolCard[]>;

const KEY_TOOLS = 'binai.m08.tools.v1';
const SLOTS_PER_ZONE = 3;

function defaultTools(): ToolsData {
  const d: Partial<ToolsData> = {};
  ZONES.forEach(z => {
    const fromDefault = z.tools.slice(0, SLOTS_PER_ZONE);
    const filled: ToolCard[] = Array.from({ length: SLOTS_PER_ZONE }).map((_, i) =>
      fromDefault[i] ?? { nameHe: '', howHe: '' },
    );
    d[z.id] = filled;
  });
  return d as ToolsData;
}

function loadTools(): ToolsData {
  try {
    const raw = localStorage.getItem(KEY_TOOLS);
    if (raw) return JSON.parse(raw);
  } catch { /* noop */ }
  return defaultTools();
}

const PersonalToolDeckPrintable: React.FC = () => {
  const { progress } = useProgressCtx();
  const [printing, setPrinting] = useState(false);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [tools, setTools] = useState<ToolsData>(() => loadTools());

  useEffect(() => {
    let el = document.querySelector<HTMLElement>('.m08-print-host');
    if (!el) {
      el = document.createElement('div');
      el.className = 'm08-print-host';
      document.body.appendChild(el);
    }
    setHost(el);
    setTools(loadTools());
  }, []);

  const handlePrint = () => {
    setTools(loadTools());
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
      <span className={styles.eyebrow}>כרטיסי הכלים · להדפסה</span>
      <h2 className={styles.title}>חבילת הכלים — 4 דפים, אזור בכל דף.</h2>
      <p className={styles.note}>
        כל אזור — דף אחד, 3 כלים. <strong>הדפיסו דו-צדדי</strong> או שמרו כ-PDF
        בקלסר. כשתלמיד באזור אדום — לקחת את הדף האדום, להראות לו את הכלים.
      </p>

      <button type="button" className={styles.btn} onClick={handlePrint}>
        <TbDownload aria-hidden /> שמרו את חבילת הכלים כ-PDF
      </button>

      {host && printing && createPortal(
        <div className={styles.deck}>
          {ZONES.map((z, idx) => {
            const zoneTools = tools[z.id] ?? [];
            return (
              <article
                key={z.id}
                className={styles.page}
                style={idx < ZONES.length - 1 ? { pageBreakAfter: 'always' } : undefined}
              >
                <header
                  className={styles.pageHeader}
                  style={{ borderBottomColor: z.colorHex }}
                >
                  <span className={styles.pageTag}>BinAI · כלי ויסות</span>
                  <div className={styles.titleRow}>
                    <span
                      className={styles.swatch}
                      style={{ background: z.colorHex }}
                      aria-hidden
                    />
                    <h1 className={styles.pageTitle} style={{ color: z.colorHex }}>
                      {z.nameHe}
                    </h1>
                  </div>
                  <p className={styles.pageShort}>{z.shortHe} · {z.descriptionHe}</p>
                  {classLine && <span className={styles.pageClass}>{classLine}</span>}
                </header>

                <section className={styles.signsBlock}>
                  <h2 className={styles.signsHead}>איך מזהים</h2>
                  <ul>
                    {z.signsHe.slice(0, 4).map((s, i) => (<li key={i}>{s}</li>))}
                  </ul>
                </section>

                <section className={styles.toolsBlock}>
                  <h2 className={styles.toolsHead}>הכלים שלכם</h2>
                  <div className={styles.toolGrid}>
                    {zoneTools.map((tool, i) => (
                      <div
                        key={i}
                        className={styles.toolCard}
                        style={{ borderInlineStartColor: z.colorHex, background: z.colorSoftHex }}
                      >
                        <span className={styles.toolNum}>{i + 1}</span>
                        <h3 className={styles.toolName}>{tool.nameHe || '—'}</h3>
                        <p className={styles.toolHow}>{tool.howHe || '—'}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <footer className={styles.pageFooter}>
                  BinAI · שיעור 8 · {z.nameHe} · {z.englishHe}
                </footer>
              </article>
            );
          })}
        </div>,
        host,
      )}
    </section>
  );
};

export default PersonalToolDeckPrintable;