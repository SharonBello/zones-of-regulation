// ═══════════════════════════════════════════════════════════════════
// Section 02 — איפה אני? (20 min)
//
// Three-phase live exercise (BOTH self + students):
//   1. SELF — 5 min · where am I right now? + why
//   2. STUDENTS — 10 min · map 5 students from this past week
//   3. REFLECTION — 5 min · what do you see in the distribution?
// ═══════════════════════════════════════════════════════════════════
import React from 'react';
import SectionShell from '@/components/SectionShell/SectionShell';
import ZoneMapIntro from './ZoneMapIntro';
import SelfZoneMap from './SelfZoneMap';
import StudentZoneMap from './StudentZoneMap';
import ZoneMapReflection from './ZoneMapReflection';

const ZoneMapSection: React.FC = () => (
  <SectionShell id="zoneMap">
    <ZoneMapIntro />
    <SelfZoneMap />
    <StudentZoneMap />
    <ZoneMapReflection />
  </SectionShell>
);

export default ZoneMapSection;