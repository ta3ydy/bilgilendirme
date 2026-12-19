import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Check } from 'lucide-react';
import { Brief } from '../types/monograph';
import { CATEGORY_META, getAdjacentBriefs } from '../data/briefs';
import { SimulatorHost } from './simulators/SimulatorHost';
import { MediaFrame } from './MediaFrame';

interface BriefReaderProps {
  brief: Brief;
  onBack: () => void;
  onSelectBrief: (briefId: string) => void;
  isBookmarked: boolean;
  onToggleBookmark: (briefId: string) => void;
  checkedActionIds: string[];
  onToggleAction: (actionId: string) => void;
}

export function BriefReader({
  brief,
  onBack,
  onSelectBrief,
  isBookmarked,
  onToggleBookmark,
  checkedActionIds,
  onToggleAction,
}: BriefReaderProps) {
  const [progress, setProgress] = useState(0);
  const { prev, next } = getAdjacentBriefs(brief.id);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [brief.id]);

  return (
    <article className="relative pb-24">
      {/* Slim editorial reading progress indicator */}
      <div className="fixed top-16 left-0 right-0 h-[2px] z-30 bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#1B4D7A] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 pt-8 md:pt-12">
        {/* Back Breadcrumb & Bookmark */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DCDBD3]">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-medium text-[#52575E] hover:text-[#16181A] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Monograph Index
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(brief.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              isBookmarked
                ? 'bg-[#EBF2F8] border-[#1B4D7A] text-[#1B4D7A]'
                : 'bg-white border-[#DCDBD3] text-[#52575E] hover:text-[#16181A]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
            {isBookmarked ? 'Saved' : 'Save Brief'}
          </button>
        </div>

        {/* Chapter Header */}
        <header className="pt-8 pb-8">
          <div className="text-xs text-[#52575E] flex flex-wrap items-center gap-2 mb-4">
            <span className="font-mono font-medium text-[#16181A]">Brief {brief.number}</span>
            <span aria-hidden="true">·</span>
            <span className={CATEGORY_META[brief.category].badgeTextClass + ' font-medium'}>
              {brief.role}
            </span>
            <span aria-hidden="true">·</span>
            <span>{brief.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{brief.readMinutes} min read</span>
          </div>

          <h1 className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#16181A] max-w-3xl">
            {brief.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#52575E] max-w-[66ch]">
            {brief.subtitle}
          </p>
        </header>

        {/* Quantitative Spec Strip */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-5 py-5 border-y border-[#DCDBD3] mb-10">
          {brief.keySpecs.map((spec) => (
            <div key={spec.label}>
              <div className="text-xs text-[#52575E]">{spec.label}</div>
              <div className="font-mono text-xl font-semibold text-[#16181A] mt-0.5 tabular-nums">
                {spec.value}
              </div>
              {spec.context && <div className="text-[11px] text-[#6E737A] mt-0.5">{spec.context}</div>}
            </div>
          ))}
        </section>

        {/* Opening Editorial Lead + Optional Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12 items-start">
          <div className={brief.image ? 'lg:col-span-7' : 'lg:col-span-10'}>
            <p className="drop-cap text-base leading-[1.78] text-[#22252A] reading-measure">
              {brief.leadParagraph}
            </p>
          </div>

          {brief.image && (
            <figure className="lg:col-span-5">
              <div className="rounded-md overflow-hidden border border-[#DCDBD3] aspect-[4/3] bg-[#EEEEE9]">
                <MediaFrame
                  src={brief.image}
                  alt={brief.imageAlt || brief.title}
                  fallbackTitle={brief.shortTitle}
                  className="w-full h-full"
                />
              </div>
              {brief.imageCaption && (
                <figcaption className="text-xs font-serif italic text-[#6E737A] mt-2 leading-relaxed">
                  {brief.imageCaption}
                </figcaption>
              )}
            </figure>
          )}
        </div>

        {/* Interactive Engineering Simulator Stage */}
        <section className="mb-14 bg-white border border-[#DCDBD3] rounded-md p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-5 border-b border-[#ECEAE3]">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#16181A]">
                {brief.simulatorTitle}
              </h2>
              <p className="text-xs text-[#52575E] mt-1">{brief.simulatorCaption}</p>
            </div>
            <span className="text-[11px] font-mono text-[#6E737A] whitespace-nowrap">Interactive Model</span>
          </div>
          <SimulatorHost briefId={brief.id} />
        </section>

        {/* Main Technical Prose Sections */}
        <div className="space-y-12 mb-14">
          {brief.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl sm:text-[1.65rem] font-medium text-[#16181A] mb-4">
                {section.heading}
              </h2>

              <div className="space-y-4 reading-measure">
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="text-[15px] leading-[1.76] text-[#2B2F34]">
                    {p}
                  </p>
                ))}
              </div>

              {section.bullets && (
                <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {section.bullets.map((b) => (
                    <li key={b.label} className="bg-white border border-[#DCDBD3] rounded-md p-4">
                      <div className="text-sm font-semibold text-[#16181A] mb-1">{b.label}</div>
                      <p className="text-xs leading-relaxed text-[#52575E]">{b.detail}</p>
                    </li>
                  ))}
                </ul>
              )}

              {section.orderedSteps && (
                <div className="mt-6 border-t border-[#DCDBD3] divide-y divide-[#DCDBD3]">
                  {section.orderedSteps.map((s) => (
                    <div key={s.step} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
                      <div className="md:col-span-2 font-mono text-xs font-semibold text-[#1B4D7A]">
                        {s.step}
                      </div>
                      <div className="md:col-span-7">
                        <h3 className="text-base font-semibold text-[#16181A]">{s.title}</h3>
                        <p className="text-sm leading-relaxed text-[#52575E] mt-1">{s.detail}</p>
                      </div>
                      <div className="md:col-span-3 md:text-right font-mono text-xs text-[#14534B] font-medium tabular-nums">
                        {s.metric || ''}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {section.table && (
                <div className="mt-8 bg-white border border-[#DCDBD3] rounded-md overflow-hidden">
                  <div className="px-4 py-3 bg-[#FAF9F6] border-b border-[#DCDBD3] text-xs font-medium text-[#52575E]">
                    {section.table.caption}
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-[#DCDBD3] text-[#52575E]">
                          {section.table.headers.map((h) => (
                            <th key={h} className="px-4 py-3 font-semibold whitespace-nowrap">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ECEAE3]">
                        {section.table.rows.map((row, ri) => (
                          <tr key={ri} className="hover:bg-[#FAF9F6]">
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`px-4 py-3 leading-relaxed ${
                                  ci === 0 ? 'font-medium text-[#16181A]' : 'text-[#52575E] tabular-nums'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Hairline Editorial Pull Quote (Top & bottom rules, zero thick left stripe) */}
        <blockquote className="my-14 py-8 border-y border-[#C4C2B7] text-center max-w-2xl mx-auto">
          <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#16181A]">
            “{brief.pullQuote.text}”
          </p>
          <footer className="mt-3 text-xs font-mono text-[#6E737A]">
            {brief.pullQuote.attribution}
          </footer>
        </blockquote>

        {/* Actionable Implementation Specifications */}
        <section className="mb-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h2 className="font-serif text-2xl font-medium text-[#16181A]">
              Implementation Action Items
            </h2>
            <span className="text-xs text-[#52575E]">Checked items sync automatically to your Action Checklist</span>
          </div>

          <div className="bg-white border border-[#DCDBD3] rounded-md divide-y divide-[#ECEAE3]">
            {brief.actionItems.map((item) => {
              const checked = checkedActionIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleAction(item.id)}
                  className="w-full text-left p-4 flex items-start gap-3.5 hover:bg-[#FAF9F6] transition-colors cursor-pointer"
                >
                  <div
                    className={`w-4.5 h-4.5 rounded-sm shrink-0 mt-0.5 flex items-center justify-center border transition-colors ${
                      checked ? 'bg-[#1B4D7A] border-[#1B4D7A] text-white' : 'bg-white border-[#B4B1A5]'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className={`text-sm font-medium ${checked ? 'line-through text-[#6E737A]' : 'text-[#16181A]'}`}>
                        {item.title}
                      </span>
                      <span className="text-xs font-mono text-[#52575E]">
                        {item.costTier}
                      </span>
                    </div>
                    <p className="text-xs text-[#52575E] mt-1">{item.detail}</p>
                    <div className="text-[11px] text-[#14534B] mt-1">{item.expectedImpact}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Standards Referenced */}
        <div className="text-xs text-[#6E737A] pb-8 border-b border-[#DCDBD3]">
          <span className="font-medium text-[#52575E]">Reference Standards: </span>
          {brief.standardsReferenced.join(' · ')}
        </div>

        {/* Previous / Next Brief Navigation */}
        <nav className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-4" aria-label="Chapter pagination">
          {prev ? (
            <button
              type="button"
              onClick={() => onSelectBrief(prev.id)}
              className="text-left p-4 rounded-md border border-[#DCDBD3] bg-white hover:border-[#1B4D7A] transition-colors cursor-pointer"
            >
              <div className="text-xs text-[#6E737A] flex items-center gap-1 mb-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous Brief ({prev.number})
              </div>
              <div className="font-serif text-base font-medium text-[#16181A]">{prev.shortTitle}</div>
            </button>
          ) : (
            <div />
          )}

          {next && (
            <button
              type="button"
              onClick={() => onSelectBrief(next.id)}
              className="text-left sm:text-right p-4 rounded-md border border-[#DCDBD3] bg-white hover:border-[#1B4D7A] transition-colors cursor-pointer"
            >
              <div className="text-xs text-[#6E737A] flex items-center sm:justify-end gap-1 mb-1">
                Next Brief ({next.number}) <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <div className="font-serif text-base font-medium text-[#16181A]">{next.shortTitle}</div>
            </button>
          )}
        </nav>
      </div>
    </article>
  );
}
