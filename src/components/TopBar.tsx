import React from 'react';
import { DomainCategory } from '../types/monograph';

export type NavTarget = 'overview' | DomainCategory;

interface TopBarProps {
  activeNav: NavTarget;
  onNavigate: (target: NavTarget) => void;
  onOpenChecklist: () => void;
  checkedCount: number;
}

export function TopBar({ activeNav, onNavigate, onOpenChecklist, checkedCount }: TopBarProps) {
  const navItems: { id: NavTarget; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'bus', label: 'City Buses' },
    { id: 'rail', label: 'Rail Systems' },
    { id: 'safety', label: 'Safety & UX' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F6F6F3]/95 backdrop-blur-sm border-b border-[#DCDBD3]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="font-serif text-xl font-semibold tracking-tight text-[#16181A] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Wayline
        </button>

        {/* Zone 2: 4 clean single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52575E]" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b ${
                  isActive
                    ? 'text-[#16181A] border-[#1B4D7A]'
                    : 'text-[#52575E] border-transparent hover:text-[#16181A] hover:border-[#C4C2B7]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenChecklist}
            className="px-4 py-2 text-xs font-medium text-white bg-[#1B4D7A] rounded-md hover:bg-[#13395B] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            Action Checklist{checkedCount > 0 ? ` (${checkedCount})` : ''}
          </button>
        </div>
      </div>
    </header>
  );
}
