// ═══════════════════════════════════════════════════════════════════
// M08 · Section flow
//
// Teachers identify their own zone first, then map their students,
// then build a class poster + tool deck. AI enters in §5 as toolkit
// generator. §6 has tabs for 3 application demos. §7 yields two
// printable artifacts: a wall poster + a tool-card deck.
// ═══════════════════════════════════════════════════════════════════
import type { SectionId, SectionMeta } from '@/types/module.types';

export const SECTIONS: SectionMeta[] = [
  {
    id: 'opening',
    number: 1,
    path: '/opening',
    shortHe: 'פתיחה',
    titleHe: 'אזורי ויסות בכיתה',
    subtitleHe: 'למה שיום אזור רגשי משנה את היכולת ללמוד — ולמה אתם כבר עושים את זה בלי לדעת',
    minutes: 25,
  },
  {
    id: 'zoneMap',
    number: 2,
    path: '/zoneMap',
    shortHe: 'איפה אני',
    titleHe: 'איפה אני? איפה הם?',
    subtitleHe: 'תרגיל חי — קודם את/ה (5 דק׳), אחר כך חמישה תלמידים מהשבוע (10 דק׳). הסדר חשוב.',
    minutes: 20,
  },
  {
    id: 'fourZones',
    number: 3,
    path: '/fourZones',
    shortHe: 'ארבעת האזורים',
    titleHe: 'ארבעת האזורים — באמת',
    subtitleHe: 'כחול · ירוק · צהוב · אדום. איך כל אחד נראה ונשמע בכיתה שלכם.',
    minutes: 15,
  },
  {
    id: 'break',
    number: 4,
    path: '/break',
    shortHe: 'הפסקה',
    titleHe: 'הפסקה · בחירת הכיתה שלכם',
    subtitleHe: 'אוויר ומים, ואז — על איזו כיתה תבנו ערכת ויסות בחלק האחרון',
    minutes: 15,
  },
  {
    id: 'ai',
    number: 5,
    path: '/ai',
    shortHe: 'AI נכנס',
    titleHe: 'AI כמחולל ערכת כלים',
    subtitleHe: 'הוא לא יסדיר במקומכם. הוא יבנה את הערכה. חמש כרטיסיות.',
    minutes: 25,
  },
  {
    id: 'applications',
    number: 6,
    path: '/applications',
    shortHe: 'שלוש שיטות',
    titleHe: 'שלוש שיטות יישום',
    subtitleHe: 'פוסטר כיתתי · ערכת כלים · תסריט תגובה. כל אחת בלשונית.',
    minutes: 35,
  },
  {
    id: 'personal',
    number: 7,
    path: '/personal',
    shortHe: 'הערכה שלכם',
    titleHe: 'ערכת הוויסות לכיתה שלכם',
    subtitleHe: 'פוסטר וכרטיסי כלים — בנו אותם עכשיו, נדפיס בסוף',
    minutes: 30,
  },
  {
    id: 'closing',
    number: 8,
    path: '/closing',
    shortHe: 'סיכום',
    titleHe: 'סיכום',
    subtitleHe: 'פוסטר · ערכת כלים · 5 כרטיסיות · התחייבות',
    minutes: 15,
  },
];

export const SECTION_BY_ID: Record<SectionId, SectionMeta> = SECTIONS.reduce(
  (acc, s) => { acc[s.id] = s; return acc; },
  {} as Record<SectionId, SectionMeta>,
);

export function getSectionIndex(id: SectionId): number {
  return SECTIONS.findIndex(s => s.id === id);
}

export function getNextSection(id: SectionId): SectionMeta | null {
  const i = getSectionIndex(id);
  return i >= 0 && i < SECTIONS.length - 1 ? SECTIONS[i + 1] : null;
}

export function getPrevSection(id: SectionId): SectionMeta | null {
  const i = getSectionIndex(id);
  return i > 0 ? SECTIONS[i - 1] : null;
}

export const TOTAL_MINUTES = SECTIONS.reduce((sum, s) => sum + s.minutes, 0);