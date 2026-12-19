export type DomainCategory = 'bus' | 'rail' | 'safety';

export type CostTier = 'Low Cost' | 'Moderate Retrofit' | 'Capital Spec';

export interface EngineeringSpec {
  label: string;
  value: string;
  context?: string;
}

export interface ComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface EditorialSection {
  heading: string;
  paragraphs: string[];
  bullets?: { label: string; detail: string }[];
  orderedSteps?: { step: string; title: string; detail: string; metric?: string }[];
  table?: ComparisonTable;
}

export interface ActionItem {
  id: string;
  title: string;
  detail: string;
  costTier: CostTier;
  expectedImpact: string;
}

export interface Brief {
  id: string;
  number: string; // e.g., "01"
  slug: string;
  category: DomainCategory;
  categoryLabel: string; // e.g., "City Bus Operations"
  role: string; // e.g., "Urban Transit Engineer"
  title: string;
  shortTitle: string;
  subtitle: string;
  readMinutes: number;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  keySpecs: EngineeringSpec[];
  leadParagraph: string;
  pullQuote: {
    text: string;
    attribution: string;
  };
  simulatorTitle: string;
  simulatorCaption: string;
  sections: EditorialSection[];
  actionItems: ActionItem[];
  standardsReferenced: string[];
}
