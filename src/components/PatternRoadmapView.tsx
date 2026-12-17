import { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { PATTERN_GUIDES } from '../data/pythonToolkit';
import type { ProblemNote, ProblemProgress } from '../types/dsa';

interface PatternRoadmapViewProps {
  problems: ProblemNote[];
  progressMap: Record<string, ProblemProgress>;
  onSelectProblem: (id: string) => void;
}

type PatternFilter = 'all' | 'remaining' | 'completed';

export function PatternRoadmapView({
  problems,
  progressMap,
  onSelectProblem,
}: PatternRoadmapViewProps) {
  const [filter, setFilter] = useState<PatternFilter>('all');

  const totalSolved = useMemo(
    () => problems.filter((p) => progressMap[p.id]?.solved).length,
    [problems, progressMap],
  );
  const pct = problems.length > 0 ? Math.round((totalSolved / problems.length) * 100) : 0;

  const visibleGuides = useMemo(() => {
    return PATTERN_GUIDES.map((guide) => {
      const matching = problems.filter((p) => p.patternId === guide.id);
      const solvedCount = matching.filter((p) => progressMap[p.id]?.solved).length;
      const isComplete = matching.length > 0 && solvedCount === matching.length;
      return { guide, matching, solvedCount, isComplete };
    }).filter((entry) => {
      if (filter === 'remaining') return !entry.isComplete;
      if (filter === 'completed') return entry.isComplete;
      return true;
    });
  }, [problems, progressMap, filter]);

  return (
    <section className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            16 Core Patterns, in Learning Order
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Learn the pattern first, then apply it across problems. Start with Easy problems in each
            group before tackling Medium and Hard.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter patterns"
          className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start shrink-0"
        >
          {(
            [
              { id: 'all', label: 'All Patterns' },
              { id: 'remaining', label: 'In Progress' },
              { id: 'completed', label: 'Mastered' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === item.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Overall Pattern Progress Strip */}
      <div className="bg-white border border-slate-200 rounded-xl px-5 py-4 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
          <span className="font-medium text-slate-800">Overall Pattern Mastery</span>
          <span>
            <strong className="font-semibold text-slate-900">{totalSolved}</strong> / {problems.length} solved ({pct}%)
          </span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-700 transition-all duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {visibleGuides.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
          <p className="text-sm text-slate-600">
            {filter === 'completed'
              ? 'No pattern groups fully mastered yet — keep solving problems on the Study Desk.'
              : 'Every pattern group is already complete!'}
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-lg transition-colors"
          >
            Show All Patterns
          </button>
        </div>
      ) : (
        <div className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl overflow-hidden">
          {visibleGuides.map(({ guide, matching, solvedCount }) => (
            <div key={guide.id} className="p-5 md:p-6 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  {String(guide.order).padStart(2, '0')}. {guide.name}
                </h2>
                <span className="text-xs font-medium text-slate-500 tabular-nums shrink-0">
                  {solvedCount} / {matching.length} solved
                </span>
              </div>

              <p className="text-sm text-slate-700">{guide.summary}</p>

              <div className="text-xs text-slate-600 space-y-1">
                <p>
                  <strong className="font-semibold text-slate-800">When to use:</strong>{' '}
                  {guide.whenToUse}
                </p>
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <strong className="font-semibold text-slate-800">Python tools:</strong>
                  {guide.coreTools.map((tool, idx) => (
                    <span key={tool} className="font-mono text-slate-700">
                      {tool}
                      {idx < guide.coreTools.length - 1 ? ',' : ''}
                    </span>
                  ))}
                </p>
              </div>

              {matching.length > 0 && (
                <div className="pt-2 flex flex-wrap gap-x-4 gap-y-2">
                  {matching.map((prob) => {
                    const isSolved = Boolean(progressMap[prob.id]?.solved);
                    return (
                      <button
                        key={prob.id}
                        type="button"
                        onClick={() => onSelectProblem(prob.id)}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium hover:underline ${
                          isSolved ? 'text-emerald-700' : 'text-blue-700 hover:text-blue-900'
                        }`}
                      >
                        {isSolved && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                        <span>{prob.name}</span>
                        <span className="text-[11px] font-normal text-slate-400">
                          ({prob.difficulty[0]})
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
