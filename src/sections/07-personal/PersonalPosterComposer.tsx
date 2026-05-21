// ═══════════════════════════════════════════════════════════════════
// PersonalPosterComposer — for each zone, capture 3 signs +
// 2 tool names that fit THIS class. Stored as a single JSON key.
// Compact composer + live preview side by side.
// ═══════════════════════════════════════════════════════════════════
import React, { useEffect, useState } from 'react';
import { ZONES } from '@/data/zones';
import type { ZoneId, CustomTopic } from '@/types/module.types';
import styles from './PersonalPosterComposer.module.scss';

interface Props {
  topic: CustomTopic;
}

interface ZonePoster {
  signs: string[];   // length 3
  tools: string[];   // length 2
}

type PosterData = Record<ZoneId, ZonePoster>;

const KEY = 'binai.m08.poster.v1';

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

function load(): PosterData {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* noop */ }
  return defaultPoster();
}
function save(data: PosterData): void {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* noop */ }
}

const PersonalPosterComposer: React.FC<Props> = ({ topic }) => {
  const [data, setData] = useState<PosterData>(() => load());

  useEffect(() => { save(data); }, [data]);

  const updateSign = (zoneId: ZoneId, i: number, val: string) => {
    setData(prev => ({
      ...prev,
      [zoneId]: { ...prev[zoneId], signs: prev[zoneId].signs.map((s, idx) => idx === i ? val : s) },
    }));
  };
  const updateTool = (zoneId: ZoneId, i: number, val: string) => {
    setData(prev => ({
      ...prev,
      [zoneId]: { ...prev[zoneId], tools: prev[zoneId].tools.map((t, idx) => idx === i ? val : t) },
    }));
  };

  return (
    <section className={styles.section}>
      <header className={styles.head}>
        <span className={styles.eyebrow}>חלק 1 · הפוסטר</span>
        <h3 className={styles.title}>הפוסטר לקיר הכיתה — {topic.subject}, כיתה {topic.grade}</h3>
        <p className={styles.hint}>
          מילאנו לכם ברירת מחדל מהזונות. <strong>החליפו</strong> כל מה שלא מתאים
          לכיתה שלכם. הצד הימני יציג איך זה ייראה בהדפסה.
        </p>
      </header>

      <div className={styles.split}>
        {/* COMPOSER */}
        <div className={styles.composer}>
          {ZONES.map(z => (
            <div key={z.id} className={[styles.zoneBlock, styles[`zone--${z.colorName}`]].join(' ')}>
              <header className={styles.zoneHead}>
                <span className={styles.swatch} aria-hidden />
                <span className={styles.zoneName}>{z.nameHe}</span>
                <span className={styles.zoneShort}>· {z.shortHe}</span>
              </header>

              <div className={styles.field}>
                <span className={styles.fieldLabel}>3 סימנים שאני רואה אצל הכיתה הזאת</span>
                {[0, 1, 2].map(i => (
                  <input
                    key={i}
                    type="text"
                    className={styles.input}
                    value={data[z.id]?.signs[i] ?? ''}
                    onChange={e => updateSign(z.id, i, e.target.value)}
                    placeholder={`סימן ${i + 1}`}
                  />
                ))}
              </div>

              <div className={styles.field}>
                <span className={styles.fieldLabel}>2 כלים שאפשר לעשות כאן, בכיתה הזאת</span>
                {[0, 1].map(i => (
                  <input
                    key={i}
                    type="text"
                    className={styles.input}
                    value={data[z.id]?.tools[i] ?? ''}
                    onChange={e => updateTool(z.id, i, e.target.value)}
                    placeholder={`כלי ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* LIVE POSTER PREVIEW */}
        <aside className={styles.preview}>
          <span className={styles.previewLabel}>תצוגה מקדימה</span>
          <div className={styles.poster}>
            <header className={styles.posterHead}>
              <h4 className={styles.posterTitle}>אזורי ויסות — {topic.subject}, כיתה {topic.grade}</h4>
            </header>
            <div className={styles.posterGrid}>
              {ZONES.map(z => (
                <div key={z.id} className={[styles.posterZone, styles[`posterZone--${z.colorName}`]].join(' ')}>
                  <span className={styles.posterZoneName}>{z.nameHe}</span>
                  <span className={styles.posterZoneShort}>{z.shortHe}</span>
                  <ul className={styles.posterList}>
                    {(data[z.id]?.signs ?? []).filter(s => s.trim()).map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                  <ul className={[styles.posterList, styles.posterListTools].join(' ')}>
                    {(data[z.id]?.tools ?? []).filter(t => t.trim()).map((t, i) => <li key={i}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <footer className={styles.posterFooter}>BinAI · M08 · אזורי ויסות</footer>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default PersonalPosterComposer;