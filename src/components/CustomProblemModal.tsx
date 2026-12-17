import { useEffect, useState } from 'react';
import { Loader2, X } from 'lucide-react';
import type { ProblemNote } from '../types/dsa';
import { slugifyProblemName } from '../utils/studyLogic';

interface CustomProblemModalProps {
  isOpen: boolean;
  initialName?: string;
  onClose: () => void;
  onCreated: (note: ProblemNote) => void;
}

export function CustomProblemModal({
  isOpen,
  initialName = '',
  onClose,
  onCreated,
}: CustomProblemModalProps) {
  const [problem, setProblem] = useState(initialName);
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setProblem(initialName);
      setDetails('');
      setError(null);
    }
  }, [isOpen, initialName]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = problem.trim();
    if (!trimmed) {
      setError('Please enter a problem name.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problem: trimmed, details: details.trim() }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not generate study notes.');
      }

      const created: ProblemNote = {
        ...data.note,
        id: `${slugifyProblemName(data.note.name)}-${Date.now().toString(36)}`,
        isCustom: true,
      };
      onCreated(created);
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not generate study notes.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-problem-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[1px]"
    >
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-lg p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="custom-problem-title" className="font-display text-lg font-semibold text-slate-900">
              Build Multi-Language Study Notes
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Generates a simple-English overview, easy step-by-step guide, hints, and commented Python 3, C, and C++ solutions.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="custom-problem-name" className="block text-xs font-semibold text-slate-700">
              Problem Name or Prompt
            </label>
            <input
              id="custom-problem-name"
              type="text"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="e.g. Subarray Sum Equals K"
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white min-h-[40px]"
              autoFocus
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="custom-problem-details" className="block text-xs font-semibold text-slate-700">
              Optional Description / Constraints
            </label>
            <textarea
              id="custom-problem-details"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Paste problem text or constraints if it is an uncommon problem..."
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg min-h-[40px]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg min-h-[40px]"
            >
              {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {loading ? 'Building Notes...' : 'Generate Study Notes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
