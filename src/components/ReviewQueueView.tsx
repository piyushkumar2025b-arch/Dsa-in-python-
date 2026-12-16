import { CheckCircle2, RotateCw } from 'lucide-react';
import type { ProblemNote, ProblemProgress } from '../types/dsa';
import { getDueReviews, type ReviewStage } from '../utils/studyLogic';

interface ReviewQueueViewProps {
  problems: ProblemNote[];
  progressMap: Record<string, ProblemProgress>;
  onOpenProblem: (id: string) => void;
  onMarkReviewDone: (problemId: string, stage: ReviewStage) => void;
  onGoToStudy: () => void;
}

export function ReviewQueueView({
  problems,
  progressMap,
  onOpenProblem,
  onMarkReviewDone,
  onGoToStudy,
}: ReviewQueueViewProps) {
  const { dueNow, upcoming } = getDueReviews(problems, progressMap);

  return (
    <section className="max-w-4xl mx-auto space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-slate-900 text-balance">
          Spaced Repetition Recall (1d · 3d · 7d)
        </h1>
        <p className="text-sm text-slate-600">
          Re-solve each problem from a blank Python file after 1 day, 3 days, and 1 week.
        </p>
      </div>

      {dueNow.length === 0 && upcoming.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            No problems queued for review yet
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Mark a problem as solved on the Study Desk and it will appear here on a 1-day, 3-day,
            and 7-day recall schedule.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onGoToStudy}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors min-h-[40px]"
            >
              Go to Study Desk
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Due Now */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-slate-900">
                Due Today ({dueNow.length})
              </h2>
              <span className="text-xs text-slate-500">Re-solve from a blank file</span>
            </div>
            {dueNow.length === 0 ? (
              <p className="p-5 text-sm text-slate-500">
                All caught up for today! Check upcoming reviews below.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {dueNow.map((item) => (
                  <li
                    key={item.problem.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-amber-700">{item.stageLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.problem.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.daysSinceSolved}d since solved</span>
                      </div>
                      <p className="font-medium text-slate-900">{item.problem.name}</p>
                      {item.progress.userOneLiner && (
                        <p className="text-xs text-slate-600 truncate">
                          Your note: {item.progress.userOneLiner}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenProblem(item.problem.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg min-h-[40px]"
                      >
                        <RotateCw className="w-3.5 h-3.5" />
                        Re-solve
                      </button>
                      <button
                        type="button"
                        onClick={() => onMarkReviewDone(item.problem.id, item.stage)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg min-h-[40px]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Done
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Upcoming */}
          {upcoming.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50/70">
                <h2 className="font-display text-sm font-semibold text-slate-900">
                  Upcoming Schedule ({upcoming.length})
                </h2>
              </div>
              <ul className="divide-y divide-slate-100">
                {upcoming.map((item) => (
                  <li
                    key={item.problem.id}
                    className="px-5 py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onOpenProblem(item.problem.id)}
                        className="text-sm font-medium text-slate-900 hover:text-blue-700 hover:underline text-left"
                      >
                        {item.problem.name}
                      </button>
                      <p className="text-xs text-slate-500">
                        Next: {item.stageLabel} · {item.problem.pattern}
                      </p>
                    </div>
                    <span className="text-xs text-slate-500 tabular-nums shrink-0">
                      Solved {item.daysSinceSolved === 0 ? 'today' : `${item.daysSinceSolved}d ago`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
