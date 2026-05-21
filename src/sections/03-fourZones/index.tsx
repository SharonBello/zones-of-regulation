// ═══════════════════════════════════════════════════════════════════
// Section 03 — ארבעת האזורים (15 min)
// Each zone in depth — signs, voices, classroom feel.
// THIS is where the 4 zone colors carry the visual weight.
// ═══════════════════════════════════════════════════════════════════
import React from 'react';
import SectionShell from '@/components/SectionShell/SectionShell';
import { ZONES } from '@/data/zones';
import styles from './FourZones.module.scss';

const FourZonesSection: React.FC = () => (
  <SectionShell id="fourZones">
    <header className={styles.head}>
      <span className={styles.eyebrow}>בעומק</span>
      <h2 className={styles.title}>ארבעת האזורים — כפי שהם בכיתה שלכם.</h2>
      <p className={styles.lede}>
        אזור אינו "מצב רוח". זה <em>תיאור גופני-קוגניטיבי</em> שאפשר לראות, לשמוע,
        ולתת לו שם. ככל שתכירו את הסימנים — תוכלו לזהות באוויר, לא בדיוק.
      </p>
    </header>

    <ol className={styles.list}>
      {ZONES.map(z => (
        <li key={z.id} className={[styles.zone, styles[`zone--${z.colorName}`]].join(' ')}>
          <header className={styles.zoneHead}>
            <span className={styles.zoneSwatch} aria-hidden />
            <div>
              <h3 className={styles.zoneName}>{z.nameHe}</h3>
              <span className={styles.zoneShort}>{z.shortHe} · {z.englishHe}</span>
            </div>
          </header>

          <p className={styles.desc}>{z.descriptionHe}</p>

          <div className={styles.split}>
            <div className={styles.col}>
              <span className={styles.colLabel}>מה אתם רואים</span>
              <ul className={styles.list2}>
                {z.signsHe.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
            <div className={styles.col}>
              <span className={styles.colLabel}>מה אתם שומעים</span>
              <ul className={[styles.list2, styles.list2Italic].join(' ')}>
                {z.voicesHe.map((v, i) => <li key={i}>"{v.replace(/"/g, '')}"</li>)}
              </ul>
            </div>
          </div>
        </li>
      ))}
    </ol>

    <aside className={styles.takeaway}>
      <p>
        <strong>חשוב לזכור:</strong> אזור אינו תכונה. אותו תלמיד נמצא ב-3 אזורים
        ביום ממוצע. <em>אזור אינו טוב או רע</em> — האדום אינו "הילד שמפריע", הוא
        סימן לכך שהמערכת שלו עומסה. תפקידנו אינו לשפוט את האזור — אלא להציע כלים
        להתקדם בו.
      </p>
    </aside>
  </SectionShell>
);

export default FourZonesSection;