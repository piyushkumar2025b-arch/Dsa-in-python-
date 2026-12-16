import { Check } from 'lucide-react';
import { PATTERN_GUIDES } from '../data/pythonToolkit';
import type { ProblemNote, ProblemProgress } from '../types/dsa';

interface PatternRoadmapViewProps {
  problems: ProblemNote[];
  progressMap: Record<string, ProblemProgress>;
  onSelectProblem: (id: string) => void;
}

export function PatternRoadmapView({
  problems,
  progressMap,
  onSelectProblem,
}: PatternRoadmapViewProps) {
  return (
    <section className="max-w-5xl mx-auto space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-slate-900 text-balance">
          16 Core Patterns, in Learning Order
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          Learn the pattern first, then apply it across problems. Start with Easy problems in each
          group before tackling Medium and Hard.
        </p>
      </div>

      <div className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl overflow-hidden">
        {PATTERN_GUIDES.map((guide) => {
          const matching = problems.filter((p) => p.patternId === guide.id);
          const solvedCount = matching.filter((p) => progressMap[p.id]?.solved).length;

          return (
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
                <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1.5">
                  {matching.map((prob) => {
                    const isSolved = Boolean(progressMap[prob.id]?.solved);
                    return (
                      <button
                        key={prob.id}
                        type="button"
                        onClick={() => onSelectProblem(prob.id)}
                        className={`inline-flex items-center gap-1 text-xs font-medium hover:underline ${
                          isSolved ? 'text-emerald-700' : 'text-blue-700 hover:text-blue-900'
                        }`}
                      >
                        {isSolved && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                        {prob.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
