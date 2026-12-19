import React, { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Search } from 'lucide-react';
import { Brief, DomainCategory } from '../types/monograph';
import { ALL_ACTION_ITEMS, CATEGORY_META, HERO_IMAGE } from '../data/briefs';
import { MediaFrame } from './MediaFrame';

type FilterMode = 'all' | DomainCategory | 'saved';

interface OverviewHubProps {
  briefs: Brief[];
  filterMode: FilterMode;
  onFilterChange: (mode: FilterMode) => void;
  onSelectBrief: (briefId: string) => void;
  bookmarks: string[];
  onToggleBookmark: (briefId: string) => void;
}

export function OverviewHub({
  briefs,
  filterMode,
  onFilterChange,
  onSelectBrief,
  bookmarks,
  onToggleBookmark,
}: OverviewHubProps) {
  const [query, setQuery] = useState('');

  const featured = useMemo(() => {
    const ids = ['brief-01', 'brief-06', 'brief-12'];
    return ids.map((id) => briefs.find((b) => b.id === id)).filter((b): b is Brief => Boolean(b));
  }, [briefs]);

  const filteredBriefs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return briefs.filter((b) => {
      if (filterMode === 'saved' && !bookmarks.includes(b.id)) return false;
      if (filterMode !== 'all' && filterMode !== 'saved' && b.category !== filterMode) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.role.toLowerCase().includes(q) ||
        b.subtitle.toLowerCase().includes(q) ||
        b.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [briefs, filterMode, bookmarks, query]);

  const lowCostCount = ALL_ACTION_ITEMS.filter((i) => i.costTier === 'Low Cost').length;

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pb-20">
      {/* Editorial Asymmetric Hero Split */}
      <section className="pt-10 md:pt-14 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between py-1">
          <div>
            <p className="text-xs font-mono tracking-wide text-[#52575E] mb-4">
              Vol. 01 · Urban Bus &amp; Intercity Rail Engineering
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#16181A] max-w-xl">
              Passenger Transit Engineering Monograph
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#52575E] max-w-[56ch]">
              Twelve specialist engineering briefs examining overcrowding recovery, doorway HVAC curtains, universal accessibility, acoustics, rolling stock ergonomics, high-speed rail broadband, smart sanitation, and late-night cabin safety.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectBrief('brief-01')}
              className="px-5 py-2.5 text-sm font-medium bg-[#1B4D7A] text-white rounded-md hover:bg-[#13395B] transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              Read Brief 01 <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#catalogue"
              className="px-4 py-2.5 text-sm font-medium text-[#16181A] border border-[#C4C2B7] rounded-md hover:bg-white transition-colors whitespace-nowrap"
            >
              Browse All 12 Briefs
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <figure className="h-full flex flex-col">
            <div className="rounded-md overflow-hidden border border-[#DCDBD3] bg-[#EEEEE9] aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[340px]">
              <MediaFrame
                src={HERO_IMAGE}
                alt="Modern low-floor electric city bus beside a contemporary glass-and-steel high-speed rail station canopy."
                fallbackTitle="Intermodal Bus & High-Speed Rail Hub"
                className="w-full h-full"
              />
            </div>
            <figcaption className="text-xs font-serif italic text-[#6E737A] mt-2.5">
              Plate 1 — Integrated low-floor surface bus and intercity rail hub architecture prioritizing level boarding and visual clarity.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Full-Width 4-Column Reference Metrics Strip */}
      <section className="border-y border-[#DCDBD3] py-6 grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">
        <div>
          <div className="font-serif text-3xl font-medium text-[#16181A] tabular-nums">12</div>
          <div className="text-xs text-[#52575E] mt-1">Specialist discipline briefs</div>
        </div>
        <div>
          <div className="font-serif text-3xl font-medium text-[#16181A] tabular-nums">12</div>
          <div className="text-xs text-[#52575E] mt-1">Interactive engineering simulators</div>
        </div>
        <div>
          <div className="font-serif text-3xl font-medium text-[#16181A] tabular-nums">{lowCostCount}</div>
          <div className="text-xs text-[#52575E] mt-1">Low-cost quick-win retrofits</div>
        </div>
        <div>
          <div className="font-serif text-3xl font-medium text-[#16181A] tabular-nums">{ALL_ACTION_ITEMS.length}</div>
          <div className="text-xs text-[#52575E] mt-1">Checklist specification items</div>
        </div>
      </section>

      {/* Featured Visual Monograph Spotlights (3-column editorial proof band) */}
      <section className="mb-16">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#16181A]">Featured Studies</h2>
            <p className="text-sm text-[#52575E] mt-1">Key architectural benchmarks across urban buses, high-speed rail, and late-night safety.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {featured.map((brief) => (
            <button
              key={brief.id}
              type="button"
              onClick={() => onSelectBrief(brief.id)}
              className="group text-left bg-white border border-[#DCDBD3] rounded-md overflow-hidden hover:border-[#9CA3AF] transition-colors flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEEEE9] border-b border-[#ECEAE3]">
                {brief.image && (
                  <MediaFrame
                    src={brief.image}
                    alt={brief.imageAlt || brief.title}
                    fallbackTitle={brief.shortTitle}
                    className="w-full h-full group-hover:scale-[1.02] transition-transform duration-300"
                  />
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-[#52575E] mb-2 flex items-center gap-1.5">
                    <span className="font-mono">{brief.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{CATEGORY_META[brief.category].shortLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{brief.readMinutes} min read</span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-[#16181A] leading-snug group-hover:text-[#1B4D7A] transition-colors">
                    {brief.title}
                  </h3>
                  <p className="text-xs text-[#52575E] leading-relaxed mt-2 line-clamp-2">{brief.subtitle}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#ECEAE3] text-xs font-medium text-[#1B4D7A] inline-flex items-center gap-1.5">
                  Open chapter &amp; simulator <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Full Filterable 12-Brief Catalogue Index */}
      <section id="catalogue" className="scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DCDBD3]">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#16181A]">Complete Monograph Index</h2>
            <p className="text-sm text-[#52575E] mt-1">Select any specialist brief to explore technical tables, step-by-step protocols, and interactive models.</p>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-[#6E737A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search briefs or roles…"
              aria-label="Search engineering briefs"
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#DCDBD3] rounded-md text-[#16181A] placeholder:text-[#7A7F86] focus:border-[#1B4D7A]"
            />
          </div>
        </div>

        {/* Interactive Filter Tabs (Functional <button> controls) */}
        <div className="flex flex-wrap items-center gap-1.5 py-4 border-b border-[#E6E4DC]">
          {(
            [
              { id: 'all', label: `All Briefs (${briefs.length})` },
              { id: 'bus', label: 'City Buses (5)' },
              { id: 'rail', label: 'Rail Systems (5)' },
              { id: 'safety', label: 'Safety & Lighting (2)' },
              { id: 'saved', label: `Saved (${bookmarks.length})` },
            ] as { id: FilterMode; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onFilterChange(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                filterMode === tab.id
                  ? 'bg-[#16181A] text-white'
                  : 'text-[#52575E] hover:bg-[#EEEEE9] hover:text-[#16181A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Clean Hairline Ledger List */}
        {filteredBriefs.length === 0 ? (
          <div className="py-16 text-center bg-white border border-[#DCDBD3] rounded-md mt-6">
            <p className="text-sm font-medium text-[#16181A]">No matching engineering briefs found.</p>
            <p className="text-xs text-[#52575E] mt-1">Try clearing your search query or switching to All Briefs.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onFilterChange('all');
              }}
              className="mt-4 px-4 py-2 text-xs font-medium text-[#1B4D7A] border border-[#1B4D7A] rounded-md hover:bg-[#EBF2F8] transition-colors cursor-pointer"
            >
              Show All Briefs
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#DCDBD3]">
            {filteredBriefs.map((brief) => {
              const saved = bookmarks.includes(brief.id);
              return (
                <article
                  key={brief.id}
                  className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center group"
                >
                  <div className="md:col-span-1 font-mono text-sm font-medium text-[#6E737A] tabular-nums">
                    {brief.number}
                  </div>

                  <div className="md:col-span-8">
                    <div className="text-xs text-[#52575E] flex flex-wrap items-center gap-1.5 mb-1">
                      <span className={CATEGORY_META[brief.category].badgeTextClass + ' font-medium'}>
                        {brief.role}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{brief.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{brief.readMinutes} min read</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectBrief(brief.id)}
                      className="text-left font-serif text-xl font-medium text-[#16181A] group-hover:text-[#1B4D7A] transition-colors cursor-pointer leading-snug"
                    >
                      {brief.title}
                    </button>
                    <p className="text-sm text-[#52575E] mt-1 leading-relaxed max-w-[68ch]">
                      {brief.subtitle}
                    </p>
                  </div>

                  <div className="md:col-span-3 flex items-center md:justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(brief.id)}
                      aria-label={saved ? `Remove bookmark for ${brief.title}` : `Bookmark ${brief.title}`}
                      className={`p-2 rounded-md border transition-colors cursor-pointer ${
                        saved
                          ? 'bg-[#EBF2F8] border-[#1B4D7A] text-[#1B4D7A]'
                          : 'bg-transparent border-[#DCDBD3] text-[#6E737A] hover:text-[#16181A] hover:border-[#A8A69B]'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectBrief(brief.id)}
                      className="px-3.5 py-2 text-xs font-medium text-[#16181A] border border-[#DCDBD3] rounded-md bg-white hover:border-[#1B4D7A] hover:text-[#1B4D7A] transition-colors whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      Read Brief <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
