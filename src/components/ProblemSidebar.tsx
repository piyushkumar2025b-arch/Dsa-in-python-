import { useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronRight, Search, Star, X } from 'lucide-react';
import { PATTERN_GUIDES, TOPIC_ORDER } from '../data/pythonToolkit';
import type { DifficultyTier, ProblemNote, ProblemProgress } from '../types/dsa';
import { filterProblems } from '../utils/studyLogic';

interface ProblemSidebarProps {
  problems: ProblemNote[];
  selectedId: string;
  progressMap: Record<string, ProblemProgress>;
  solvedTodayCount: number;
  totalSolvedCount: number;
  onSelectProblem: (id: string) => void;
}

export function ProblemSidebar({
  problems,
  selectedId,
  progressMap,
  solvedTodayCount,
  totalSolvedCount,
  onSelectProblem,
}: ProblemSidebarProps) {
  const [query, setQuery] = useState('');
  const [groupBy, setGroupBy] = useState<'topic' | 'pattern'>('topic');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'solved' | 'starred'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | DifficultyTier>('all');
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const filtered = useMemo(
    () => filterProblems(problems, query, statusFilter, progressMap, difficultyFilter),
    [problems, query, statusFilter, progressMap, difficultyFilter],
  );

  const groupedSections = useMemo(() => {
    const isSearching = query.trim().length > 0;
    if (groupBy === 'topic') {
      const map = new Map<string, ProblemNote[]>();
      const customList = filtered.filter((p) => p.isCustom);
      if (customList.length > 0) {
        map.set('Custom Problems', customList);
      }
      for (const topic of TOPIC_ORDER) {
        map.set(topic, []);
      }
      for (const p of filtered) {
        if (p.isCustom) continue;
        const list = map.get(p.topic) ?? [];
        list.push(p);
        map.set(p.topic, list);
      }
      return Array.from(map.entries())
        .filter(([, items]) => items.length > 0)
        .map(([title, items]) => ({
          key: title,
          title,
          items,
          forceExpand: isSearching,
        }));
    }

    // Group by the 16 ordered patterns
    const map = new Map<string, { title: string; items: ProblemNote[] }>();
    for (const guide of PATTERN_GUIDES) {
      map.set(guide.id, {
        title: `${String(guide.order).padStart(2, '0')}. ${guide.name}`,
        items: [],
      });
    }
    for (const p of filtered) {
      const bucket = map.get(p.patternId);
      if (bucket) {
        bucket.items.push(p);
      }
    }
    return Array.from(map.entries())
      .filter(([, group]) => group.items.length > 0)
      .map(([key, group]) => ({
        key,
        title: group.title,
        items: group.items,
        forceExpand: isSearching,
      }));
  }, [filtered, groupBy, query]);

  const toggleGroup = (key: string) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const areAllCollapsed =
    groupedSections.length > 0 &&
    groupedSections.every((section) => Boolean(collapsedGroups[section.key]));

  const handleToggleAllGroups = () => {
    if (areAllCollapsed) {
      setCollapsedGroups({});
    } else {
      const next: Record<string, boolean> = {};
      for (const section of groupedSections) {
        next[section.key] = true;
      }
      setCollapsedGroups(next);
    }
  };

  const dailyPct = Math.min(100, Math.round((solvedTodayCount / 2) * 100));

  return (
    <aside
      aria-label="Problem Navigator"
      className="w-full lg:w-80 shrink-0 bg-white border border-slate-200/90 rounded-2xl shadow-[0_1px_3px_rgba(15,23,42,0.03)] flex flex-col lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] overflow-hidden"
    >
      {/* Daily & overall progress summary */}
      <div className="p-4 border-b border-slate-200 space-y-2.5">
        <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
          <span>
            <strong className="font-semibold text-slate-900">{solvedTodayCount} / 2</strong> today
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="font-semibold text-slate-900">{totalSolvedCount}</strong> / {problems.length} solved
          </span>
        </div>
        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-700 transition-all duration-200"
            style={{ width: `${dailyPct}%` }}
          />
        </div>

        {/* Search input */}
        <div className="relative">
          <label htmlFor="problem-search" className="sr-only">
            Search problems, patterns, or tools
          </label>
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="problem-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search problem or pattern... (/)"
            className="w-full pl-9 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors min-h-[40px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Group by + Expand/Collapse All */}
        <div className="flex items-center justify-between gap-2">
          <div
            role="group"
            aria-label="Group problems by"
            className="flex items-center p-0.5 bg-slate-100 rounded-lg"
          >
            <button
              type="button"
              onClick={() => setGroupBy('topic')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                groupBy === 'topic'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Topics
            </button>
            <button
              type="button"
              onClick={() => setGroupBy('pattern')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                groupBy === 'pattern'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Patterns
            </button>
          </div>

          {!query.trim() && groupedSections.length > 0 && (
            <button
              type="button"
              onClick={handleToggleAllGroups}
              className="text-[11px] font-medium text-slate-600 hover:text-slate-900 hover:underline whitespace-nowrap shrink-0"
            >
              {areAllCollapsed ? 'Expand all' : 'Collapse all'}
            </button>
          )}
        </div>

        {/* Status filter (All | Todo | Solved | Starred) */}
        <div
          role="group"
          aria-label="Filter by status"
          className="grid grid-cols-4 gap-0.5 p-0.5 bg-slate-100 rounded-lg"
        >
          {(['all', 'todo', 'solved', 'starred'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-2 py-1 text-[11px] font-medium rounded-md capitalize transition-colors whitespace-nowrap ${
                statusFilter === status
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Difficulty quick-filter */}
        <div
          role="group"
          aria-label="Filter by difficulty"
          className="grid grid-cols-4 gap-0.5 p-0.5 bg-slate-100 rounded-lg"
        >
          {(
            [
              { value: 'all', label: 'All Levels' },
              { value: 'Easy', label: 'Easy' },
              { value: 'Medium', label: 'Medium' },
              { value: 'Hard', label: 'Hard' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setDifficultyFilter(opt.value)}
              className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
                difficultyFilter === opt.value
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable problem list */}
      <div className="overflow-y-auto divide-y divide-slate-100 flex-1 max-h-[420px] lg:max-h-none">
        {groupedSections.length === 0 ? (
          <div className="p-6 text-center space-y-3">
            <p className="text-sm text-slate-500">No matching problems found.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setStatusFilter('all');
                setDifficultyFilter('all');
              }}
              className="px-3.5 py-1.5 text-xs font-medium text-blue-700 bg-blue-50/70 border border-blue-200 hover:bg-blue-100 rounded-md transition-colors whitespace-nowrap"
            >
              Reset filters
            </button>
          </div>
        ) : (
          groupedSections.map((section) => {
            const isCollapsed = !section.forceExpand && Boolean(collapsedGroups[section.key]);
            const solvedInGroup = section.items.filter(
              (item) => progressMap[item.id]?.solved,
            ).length;

            return (
              <div key={section.key}>
                <button
                  type="button"
                  onClick={() => toggleGroup(section.key)}
                  aria-expanded={!isCollapsed}
                  className="w-full px-4 py-2.5 flex items-center justify-between text-left bg-slate-50/70 hover:bg-slate-100/80 transition-colors min-h-[40px]"
                >
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 truncate pr-2">
                    {isCollapsed ? (
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    )}
                    <span className="truncate">{section.title}</span>
                  </span>
                  <span className="text-xs text-slate-500 tabular-nums shrink-0">
                    {solvedInGroup}/{section.items.length}
                  </span>
                </button>

                {!isCollapsed && (
                  <ul className="py-1">
                    {section.items.map((item) => {
                      const isSelected = item.id === selectedId;
                      const isSolved = Boolean(progressMap[item.id]?.solved);
                      const isStarred = Boolean(progressMap[item.id]?.starred);
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => onSelectProblem(item.id)}
                            className={`w-full px-4 py-2 text-left flex items-center justify-between gap-2 text-sm transition-colors min-h-[40px] ${
                              isSelected
                                ? 'bg-blue-50/90 text-blue-950 font-semibold'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span className="truncate">{item.name}</span>
                            <span className="flex items-center gap-1.5 shrink-0">
                              <span
                                className={`text-[11px] tabular-nums ${
                                  item.difficulty === 'Easy'
                                    ? 'text-emerald-700'
                                    : item.difficulty === 'Medium'
                                      ? 'text-amber-700'
                                      : 'text-rose-700'
                                }`}
                              >
                                {item.difficulty}
                              </span>
                              {isStarred && (
                                <Star
                                  className="w-3.5 h-3.5 fill-amber-400 text-amber-500 shrink-0"
                                  aria-label="Starred"
                                />
                              )}
                              {isSolved && (
                                <Check
                                  className="w-4 h-4 text-emerald-600 shrink-0"
                                  aria-label="Solved"
                                />
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
