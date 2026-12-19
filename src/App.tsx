import React, { useEffect, useState } from 'react';
import { ALL_BRIEFS, getBriefById } from './data/briefs';
import { DomainCategory } from './types/monograph';
import { TopBar, NavTarget } from './components/TopBar';
import { OverviewHub } from './components/OverviewHub';
import { BriefReader } from './components/BriefReader';
import { ChecklistDrawer } from './components/ChecklistDrawer';

const BOOKMARKS_KEY = 'wayline_bookmarks_v1';
const CHECKED_KEY = 'wayline_checked_actions_v1';

type FilterMode = 'all' | DomainCategory | 'saved';

function readStoredList(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedBriefId, setSelectedBriefId] = useState<string | null>(() => {
    const hash = window.location.hash.replace('#', '');
    return getBriefById(hash) ? hash : null;
  });
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>(() => readStoredList(BOOKMARKS_KEY));
  const [checkedActionIds, setCheckedActionIds] = useState<string[]>(() => readStoredList(CHECKED_KEY));

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKED_KEY, JSON.stringify(checkedActionIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedActionIds]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      setSelectedBriefId(getBriefById(hash) ? hash : null);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const activeBrief = selectedBriefId ? getBriefById(selectedBriefId) : undefined;

  const activeNav: NavTarget = activeBrief
    ? activeBrief.category
    : filterMode === 'bus' || filterMode === 'rail' || filterMode === 'safety'
    ? filterMode
    : 'overview';

  const handleSelectBrief = (briefId: string) => {
    setSelectedBriefId(briefId);
    window.location.hash = briefId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToIndex = () => {
    setSelectedBriefId(null);
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTopNav = (target: NavTarget) => {
    setSelectedBriefId(null);
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    if (target === 'overview') {
      setFilterMode('all');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setFilterMode(target);
      requestAnimationFrame(() => {
        const el = document.getElementById('catalogue');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    }
  };

  const toggleBookmark = (briefId: string) => {
    setBookmarks((prev) =>
      prev.includes(briefId) ? prev.filter((id) => id !== briefId) : [...prev, briefId]
    );
  };

  const toggleAction = (actionId: string) => {
    setCheckedActionIds((prev) =>
      prev.includes(actionId) ? prev.filter((id) => id !== actionId) : [...prev, actionId]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F3] text-[#16181A]">
      <TopBar
        activeNav={activeNav}
        onNavigate={handleTopNav}
        onOpenChecklist={() => setChecklistOpen(true)}
        checkedCount={checkedActionIds.length}
      />

      <main className="flex-1">
        {activeBrief ? (
          <BriefReader
            brief={activeBrief}
            onBack={handleBackToIndex}
            onSelectBrief={handleSelectBrief}
            isBookmarked={bookmarks.includes(activeBrief.id)}
            onToggleBookmark={toggleBookmark}
            checkedActionIds={checkedActionIds}
            onToggleAction={toggleAction}
          />
        ) : (
          <OverviewHub
            briefs={ALL_BRIEFS}
            filterMode={filterMode}
            onFilterChange={setFilterMode}
            onSelectBrief={handleSelectBrief}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
          />
        )}
      </main>

      <footer className="border-t border-[#DCDBD3] bg-[#F6F6F3]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6E737A]">
          <div className="font-serif text-sm text-[#16181A]">Wayline Transit Monograph</div>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => handleTopNav('bus')} className="hover:text-[#16181A] cursor-pointer">
              City Buses
            </button>
            <button type="button" onClick={() => handleTopNav('rail')} className="hover:text-[#16181A] cursor-pointer">
              Rail Systems
            </button>
            <button type="button" onClick={() => handleTopNav('safety')} className="hover:text-[#16181A] cursor-pointer">
              Safety &amp; UX
            </button>
            <button type="button" onClick={() => setChecklistOpen(true)} className="hover:text-[#16181A] cursor-pointer">
              Action Checklist
            </button>
          </div>
        </div>
      </footer>

      <ChecklistDrawer
        open={checklistOpen}
        onClose={() => setChecklistOpen(false)}
        checkedIds={checkedActionIds}
        onToggle={toggleAction}
        onClearAll={() => setCheckedActionIds([])}
        onJumpToBrief={handleSelectBrief}
      />
    </div>
  );
}
