import { useEffect, useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import type { CodeLanguage, ProblemNote, ProblemProgress } from '../types/dsa';
import { getLanguageLabel, type ReviewStage } from '../utils/studyLogic';

interface PostSolvePanelProps {
  note: ProblemNote;
  progress: ProblemProgress;
  codeLanguage?: CodeLanguage;
  onSaveOneLiner: (text: string) => void;
  onToggleReviewStage: (stage: ReviewStage) => void;
  onSaveReviewResult: (
    code: string,
    feedback: string,
    currentComplexity: string,
    tip: string,
  ) => void;
}

const CODE_PLACEHOLDERS: Record<CodeLanguage, string> = {
  python: 'def solve(...):\n    # Paste your working Python 3 solution here',
  c: 'int solve(...) {\n    // Paste your working C solution here\n}',
  cpp: 'class Solution {\npublic:\n    // Paste your working C++ solution here\n};',
};

export function PostSolvePanel({
  note,
  progress,
  codeLanguage = 'python',
  onSaveOneLiner,
  onToggleReviewStage,
  onSaveReviewResult,
}: PostSolvePanelProps) {
  const [oneLiner, setOneLiner] = useState(progress.userOneLiner);
  const [savedNotice, setSavedNotice] = useState(false);

  const [reviewLanguage, setReviewLanguage] = useState<CodeLanguage>(codeLanguage);
  const [code, setCode] = useState(progress.userSolution);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setReviewLanguage(codeLanguage);
  }, [codeLanguage]);

  useEffect(() => {
    setOneLiner(progress.userOneLiner);
    setCode(progress.userSolution);
    setFeedback(null);
    setError(null);
    setSavedNotice(false);
  }, [note.id, progress.userOneLiner, progress.userSolution]);

  const handleSaveOneLiner = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveOneLiner(oneLiner);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  const handleReviewCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      setError(`Paste your ${getLanguageLabel(reviewLanguage)} solution first to get an efficiency tip.`);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problem: note.name,
          pattern: note.pattern,
          targetComplexity: note.targetComplexity,
          language: reviewLanguage,
          code,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not review your solution.');
      }

      setFeedback(data.feedback);
      onSaveReviewResult(
        code,
        data.feedback,
        data.currentComplexity,
        data.efficiencyTip,
      );
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not review your solution.');
    } finally {
      setLoading(false);
    }
  };

  if (!progress.solved) {
    return null;
  }

  const solvedDateLabel = progress.solvedAt
    ? new Date(progress.solvedAt).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Today';

  return (
    <section
      aria-label="After-Solve Reflection and Code Review"
      className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Solved Notes &amp; Recall Schedule
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            Solved {solvedDateLabel} · Re-solve from a blank file at Day 1, Day 3, and Day 7
          </p>
        </div>

        {/* 1d / 3d / 7d Spaced Repetition Checkboxes */}
        <div className="flex flex-wrap items-center gap-4">
          {(
            [
              { key: 'day1', label: 'Day 1' },
              { key: 'day3', label: 'Day 3' },
              { key: 'day7', label: 'Day 7' },
            ] as const
          ).map((item) => (
            <label
              key={item.key}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none min-h-[36px]"
            >
              <input
                type="checkbox"
                checked={progress.reviews[item.key]}
                onChange={() => onToggleReviewStage(item.key)}
                className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
              />
              {item.label}
            </label>
          ))}
        </div>
      </div>

      {/* One-line Pattern + Complexity Note */}
      <form onSubmit={handleSaveOneLiner} className="space-y-2">
        <label
          htmlFor="one-line-note"
          className="block text-xs font-semibold tracking-wide text-slate-600"
        >
          YOUR ONE-LINE NOTE (PATTERN + COMPLEXITY)
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            id="one-line-note"
            type="text"
            value={oneLiner}
            onChange={(e) => setOneLiner(e.target.value)}
            placeholder={`e.g. ${note.pattern} — ${note.targetComplexity}`}
            className="flex-1 px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white min-h-[40px]"
          />
          <button
            type="submit"
            className="px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap min-h-[40px]"
          >
            {savedNotice ? 'Saved' : 'Save Note'}
          </button>
        </div>
      </form>

      {/* Paste Solution & Get 1 Efficiency Tip */}
      <form onSubmit={handleReviewCode} className="space-y-3 pt-2 border-t border-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="student-solution-code"
            className="block text-xs font-semibold tracking-wide text-slate-600"
          >
            YOUR {getLanguageLabel(reviewLanguage).toUpperCase()} SOLUTION (OPTIONAL — GET 1 EFFICIENCY TIP)
          </label>
          <div
            role="group"
            aria-label="Review code language"
            className="flex items-center p-0.5 bg-slate-100 rounded-lg"
          >
            {(
              [
                { id: 'python', label: 'Python 3' },
                { id: 'c', label: 'C' },
                { id: 'cpp', label: 'C++' },
              ] as const
            ).map((lang) => (
              <button
                key={lang.id}
                type="button"
                onClick={() => setReviewLanguage(lang.id)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
                  reviewLanguage === lang.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
        <textarea
          id="student-solution-code"
          rows={6}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder={CODE_PLACEHOLDERS[reviewLanguage]}
          spellCheck={false}
          className="w-full px-3.5 py-2.5 font-mono text-xs leading-relaxed bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white"
        />

        {error && (
          <p role="alert" className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <div className="flex items-center justify-end">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap min-h-[40px]"
          >
            {loading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Reviewing...
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                Get 1 Efficiency Tip
              </>
            )}
          </button>
        </div>
      </form>

      {/* Saved / Live Review Output */}
      {(progress.lastTip || feedback) && (
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5">
          {progress.lastReviewCurrentComplexity && (
            <div className="text-xs font-mono text-slate-600 tabular-nums">
              Detected Complexity: {progress.lastReviewCurrentComplexity}
            </div>
          )}
          {feedback && <p className="text-sm text-slate-700">{feedback}</p>}
          {progress.lastTip && (
            <p className="text-sm font-medium text-slate-900">
              Efficiency Tip: <span className="font-normal text-slate-800">{progress.lastTip}</span>
            </p>
          )}
        </div>
      )}
    </section>
  );
}
