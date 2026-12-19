import { Brief, DomainCategory } from '../types/monograph';
import { BUS_BRIEFS } from './busBriefs';
import { RAIL_BRIEFS } from './railBriefs';
import { SAFETY_BRIEFS } from './safetyBriefs';

export const HERO_IMAGE = '/src/assets/images/hero_transit_monograph_1797677783555.jpg';

export const ALL_BRIEFS: Brief[] = [...BUS_BRIEFS, ...RAIL_BRIEFS, ...SAFETY_BRIEFS];

export const CATEGORY_META: Record<
  DomainCategory,
  { label: string; shortLabel: string; accentClass: string; badgeTextClass: string; hex: string }
> = {
  bus: {
    label: 'City Bus Operations & Cabin Engineering',
    shortLabel: 'City Buses',
    accentClass: 'text-[#2F3E4E]',
    badgeTextClass: 'text-[#2F3E4E]',
    hex: '#2F3E4E',
  },
  rail: {
    label: 'Intercity & High-Speed Rail Systems',
    shortLabel: 'Rail Systems',
    accentClass: 'text-[#1B4D7A]',
    badgeTextClass: 'text-[#1B4D7A]',
    hex: '#1B4D7A',
  },
  safety: {
    label: 'Cross-Modal Safety, Egress & Lighting',
    shortLabel: 'Safety & UX',
    accentClass: 'text-[#14534B]',
    badgeTextClass: 'text-[#14534B]',
    hex: '#14534B',
  },
};

export function getBriefById(id: string): Brief | undefined {
  return ALL_BRIEFS.find((b) => b.id === id);
}

export function getAdjacentBriefs(id: string): { prev?: Brief; next?: Brief } {
  const index = ALL_BRIEFS.findIndex((b) => b.id === id);
  if (index === -1) return {};
  return {
    prev: index > 0 ? ALL_BRIEFS[index - 1] : undefined,
    next: index < ALL_BRIEFS.length - 1 ? ALL_BRIEFS[index + 1] : undefined,
  };
}

export const ALL_ACTION_ITEMS = ALL_BRIEFS.flatMap((brief) =>
  brief.actionItems.map((item) => ({
    ...item,
    briefId: brief.id,
    briefNumber: brief.number,
    briefTitle: brief.shortTitle,
    category: brief.category,
  }))
);
