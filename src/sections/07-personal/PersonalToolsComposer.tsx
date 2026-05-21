// ═══════════════════════════════════════════════════════════════════
// PersonalToolsComposer — for each zone, capture 3 tool cards
// (name + how). Stored as single JSON key. Less complex than the
// poster — the tool deck is the second printable.
// ═══════════════════════════════════════════════════════════════════
import React, { useEffect, useState } from 'react';
import { ZONES } from '@/data/zones';
import type { ZoneId, CustomTopic, ToolCard } from '@/types/module.types';
import styles from './PersonalToolsComposer.module.scss';

interface Props {
  topic: CustomTopic;
}

type ToolsData = Record<ZoneId, ToolCard[]>;

const KEY = 'binai.m08.tools.v1';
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

function load(): ToolsData {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* noop */ }
  return defaultTools();
}
function save(data: ToolsData): void {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* noop */ }
}

const PersonalToolsComposer: React.FC<Props> = ({ topic }) => {
  const [data, setData] = useState<ToolsData>(() => load());
  const [activeZone, setActiveZone] = useState<ZoneId>('green');

  useEffect(() => { save(data); }, [data]);

  const updateTool = (zoneId: ZoneId, i: number, patch: Partial<ToolCard>) => {
    setData(prev => ({
      ...prev,
      [zoneId]: prev[zoneId].map((t, idx) => idx === i ? { ...t, ...patch } : t),
    }));
  };

  const active = ZONES.find(z => z.id === activeZone)!;
  const tools = data[activeZone] ?? [];

  return (
    <section className={styles.section}>
      <header className={styles.head}>
        <span className={styles.eyebrow}>חלק 2 · כרטיסי כלים</span>
        <h3 className={styles.title}>3 כלים לכל אזור — שתלמיד יוכל לשלוף</h3>
        <p className={styles.hint}>
          לחצו על אזור למלא את הכלים שלו. <strong>שמרנו ברירות מחדל</strong> מהזונות —
          החליפו במה שאתם יודעים שיעבוד בכיתה שלכם.
        </p>
      </header>

      <div className={styles.tabs}>
        {ZONES.map(z => (
          <button
            key={z.id}
            type="button"
            className={[
              styles.tab,
              styles[`tab--${z.colorName}`],
              activeZone === z.id && styles.tabActive,
            ].filter(Boolean).join(' ')}
            onClick={() => setActiveZone(z.id)}
          >
            <span className={styles.tabSwatch} aria-hidden />
            <span>{z.nameHe}</span>
          </button>
        ))}
      </div>

      <div className={styles.cardsGrid}>
        {tools.map((tool, i) => (
          <div key={i} className={[styles.toolCard, styles[`toolCard--${active.colorName}`]].join(' ')}>
            <span className={styles.toolNum}>0{i + 1}</span>
            <input
              type="text"
              className={styles.toolName}
              value={tool.nameHe}
              onChange={e => updateTool(activeZone, i, { nameHe: e.target.value })}
              placeholder="שם הכלי (קצר)"
            />
            <textarea
              className={styles.toolHow}
              rows={3}
              value={tool.howHe}
              onChange={e => updateTool(activeZone, i, { howHe: e.target.value })}
              placeholder="איך זה נעשה — משפט אחד, ספציפי"
            />
            <span className={styles.toolMeta}>
              {active.shortHe} · {topic.subject}, כיתה {topic.grade}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PersonalToolsComposer;