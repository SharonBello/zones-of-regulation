// ═══════════════════════════════════════════════════════════════════
// M08 · Type definitions
// ═══════════════════════════════════════════════════════════════════

export type SectionId =
  | 'opening'
  | 'zoneMap'
  | 'fourZones'
  | 'break'
  | 'ai'
  | 'applications'
  | 'personal'
  | 'closing';

export interface SectionMeta {
  id:          SectionId;
  number:      number;
  path:        string;
  shortHe:     string;
  titleHe:     string;
  subtitleHe:  string;
  minutes:     number;
}

/** The 3 application demos in §6 */
export type TechniqueKey = 'poster' | 'tools' | 'script';

/** The 4 Zones of Regulation */
export type ZoneId = 'blue' | 'green' | 'yellow' | 'red';

/** Metadata for one zone — shown in §3, §6, and printables */
export interface ZoneMeta {
  id:            ZoneId;
  nameHe:        string;
  englishHe:     string;
  shortHe:       string;
  descriptionHe: string;
  colorName:     'blue' | 'green' | 'yellow' | 'red';
  colorHex:      string;
  colorSoftHex:  string;
  signsHe:       string[];   // classroom behavioral signs of this zone
  voicesHe:      string[];   // sample student voices
  tools:         ToolCard[]; // default tools for this zone (teacher overrides in §7)
}

/** A regulation tool — for tool-card printables */
export interface ToolCard {
  nameHe:  string;
  howHe:   string;
}

/** Age tier */
export type AgeTier = 'elementary' | 'middle' | 'high';

export interface CustomTopic {
  subject:  string;
  grade:    string;
  ageTier:  AgeTier;
  topic:    string;
  context?: string;
}

export interface SectionProgress {
  visited:     boolean;
  completed:   boolean;
  completedAt: number | null;
}

export interface ModuleProgress {
  sections:           Record<SectionId, SectionProgress>;
  customTopic:        CustomTopic | null;
  personalTechnique:  TechniqueKey | null;
}