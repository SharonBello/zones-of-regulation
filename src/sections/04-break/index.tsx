import React, { useState } from 'react';
import SectionShell from '@/components/SectionShell/SectionShell';
import { useProgressCtx } from '@/components/ModuleShell/ModuleProgressContext';
import type { CustomTopic } from '@/types/module.types';
import ClassPicker from './ClassPicker';
import styles from './index.module.scss';

const BreakSection: React.FC = () => {
  const { progress, setCustomTopic } = useProgressCtx();
  const [topic, setTopic] = useState<CustomTopic | null>(progress.customTopic);

  const isValid = !!topic
    && topic.subject.trim() !== ''
    && topic.grade.trim() !== ''
    && topic.topic.trim() !== '';

  const handleChange = (next: CustomTopic) => {
    setTopic(next);
    setCustomTopic(next);
  };

  return (
    <SectionShell id="break" canAdvance={isValid}>
      <section className={styles.breakBanner}>
        <span className={styles.eyebrow}>הפסקה</span>
        <h2 className={styles.bannerTitle}>קחו 10 דקות.</h2>
        <p className={styles.bannerBody}>
          אוויר. מים. ארוחה קלה. אחר כך נמלא את הטופס — הוא יקבע על איזו כיתה
          תבנו פוסטר וערכת כלים בחלק האחרון.
        </p>
      </section>

      <ClassPicker value={topic} onChange={handleChange} />

      {!isValid && (
        <p className={styles.gateHint}>
          ⌗ אי אפשר להתקדם בלי למלא: מקצוע, שכבה, ומאפיין מרכזי של הכיתה.
        </p>
      )}
    </SectionShell>
  );
};

export default BreakSection;