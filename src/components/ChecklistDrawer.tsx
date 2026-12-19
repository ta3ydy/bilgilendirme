import React, { useState, useMemo } from 'react';
import { X, Check, Copy, Download, RotateCcw } from 'lucide-react';
import { ALL_ACTION_ITEMS } from '../data/briefs';
import { CostTier, DomainCategory } from '../types/monograph';

interface ChecklistDrawerProps {
  open: boolean;
  onClose: () => void;
  checkedIds: string[];
  onToggle: (id: string) => void;
  onClearAll: () => void;
  onJumpToBrief: (briefId: string) => void;
}

export function ChecklistDrawer({
  open,
  onClose,
  checkedIds,
  onToggle,
  onClearAll,
  onJumpToBrief,
}: ChecklistDrawerProps) {
  const [tierFilter, setTierFilter] = useState<'all' | CostTier>('all');
  const [domainFilter, setDomainFilter] = useState<'all' | DomainCategory>('all');
  const [copied, setCopied] = useState(false);

  const visibleItems = useMemo(() => {
    return ALL_ACTION_ITEMS.filter((item) => {
      if (tierFilter !== 'all' && item.costTier !== tierFilter) return false;
      if (domainFilter !== 'all' && item.category !== domainFilter) return false;
      return true;
    });
  }, [tierFilter, domainFilter]);

  const buildMarkdown = () => {
    const selected = ALL_ACTION_ITEMS.filter((i) => checkedIds.includes(i.id));
    const list = selected.length > 0 ? selected : visibleItems;
    const header = selected.length > 0
      ? `# Wayline Transit Action Checklist (${selected.length} Selected Items)\n`
      : `# Wayline Transit Action Checklist (Full Filtered Spec — ${list.length} Items)\n`;
    const body = list
      .map(
        (i) =>
          `- [${checkedIds.includes(i.id) ? 'x' : ' '}] **${i.title}** *(Brief ${i.briefNumber} · ${i.costTier})*\n  ${i.detail} — Impact: ${i.expectedImpact}`
      )
      .join('\n');
    return `${header}\n${body}\n`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildMarkdown());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([buildMarkdown()], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wayline-transit-checklist.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!open) return null;

  const pct = Math.round((checkedIds.length / ALL_ACTION_ITEMS.length) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Implementation Action Checklist">
      <div className="absolute inset-0 bg-[#16181A]/35 backdrop-blur-[1px]" onClick={onClose} />

      <aside className="relative w-full max-w-xl bg-[#F6F6F3] h-full border-l border-[#DCDBD3] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-[#DCDBD3] flex items-start justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-medium text-[#16181A]">Action Checklist</h2>
            <p className="text-xs text-[#52575E] mt-1 tabular-nums">
              {checkedIds.length} of {ALL_ACTION_ITEMS.length} recommendations selected ({pct}%)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checklist"
            className="p-2 text-[#52575E] hover:text-[#16181A] hover:bg-[#F2F1EC] rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Bar & Filters */}
        <div className="px-6 py-4 bg-white border-b border-[#ECEAE3] space-y-3">
          <div className="h-1.5 w-full bg-[#E6E4DC] rounded-full overflow-hidden">
            <div className="h-full bg-[#1B4D7A] transition-[width] duration-200" style={{ width: `${pct}%` }} />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['all', 'Low Cost', 'Moderate Retrofit', 'Capital Spec'] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded border transition-colors cursor-pointer ${
                  tierFilter === tier
                    ? 'bg-[#16181A] border-[#16181A] text-white'
                    : 'bg-[#FAF9F6] border-[#DCDBD3] text-[#52575E] hover:text-[#16181A]'
                }`}
              >
                {tier === 'all' ? 'All Tiers' : tier}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'All Modes' },
                { id: 'bus', label: 'City Bus' },
                { id: 'rail', label: 'Rail' },
                { id: 'safety', label: 'Safety' },
              ] as { id: 'all' | DomainCategory; label: string }[]
            ).map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDomainFilter(d.id)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                  domainFilter === d.id
                    ? 'bg-[#EBF2F8] text-[#1B4D7A]'
                    : 'text-[#6E737A] hover:text-[#16181A]'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Checklist Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2.5">
          {visibleItems.map((item) => {
            const checked = checkedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="bg-white border border-[#DCDBD3] rounded-md p-3.5 flex items-start gap-3"
              >
                <button
                  type="button"
                  onClick={() => onToggle(item.id)}
                  aria-label={`Toggle ${item.title}`}
                  className={`w-4.5 h-4.5 rounded-sm shrink-0 mt-0.5 flex items-center justify-center border cursor-pointer ${
                    checked ? 'bg-[#1B4D7A] border-[#1B4D7A] text-white' : 'bg-white border-[#B4B1A5]'
                  }`}
                >
                  {checked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] text-[#6E737A] flex items-center gap-1.5 mb-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onJumpToBrief(item.briefId);
                      }}
                      className="font-mono text-[#1B4D7A] hover:underline cursor-pointer"
                    >
                      Brief {item.briefNumber}
                    </button>
                    <span aria-hidden="true">·</span>
                    <span>{item.costTier}</span>
                  </div>
                  <div className={`text-xs font-semibold leading-snug ${checked ? 'line-through text-[#6E737A]' : 'text-[#16181A]'}`}>
                    {item.title}
                  </div>
                  <div className="text-[11px] text-[#52575E] mt-1">{item.expectedImpact}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Export Actions */}
        <div className="px-6 py-4 bg-white border-t border-[#DCDBD3] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClearAll}
            disabled={checkedIds.length === 0}
            className="text-xs text-[#6E737A] hover:text-[#16181A] inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="px-3.5 py-2 text-xs font-medium text-[#16181A] border border-[#DCDBD3] rounded-md hover:bg-[#F6F6F3] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" /> {copied ? 'Copied' : 'Copy Markdown'}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="px-3.5 py-2 text-xs font-medium text-white bg-[#1B4D7A] rounded-md hover:bg-[#13395B] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Export .md
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
