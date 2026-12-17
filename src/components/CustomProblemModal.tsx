import { useEffect, useState } from 'react';
import { Loader2, X } from 'lucide-react';
import { TOPIC_ORDER } from '../data/pythonToolkit';
import type { DifficultyTier, ProblemNote, TopicName } from '../types/dsa';
import { slugifyProblemName } from '../utils/studyLogic';

interface CustomProblemModalProps {
  isOpen: boolean;
  initialName?: string;
  onClose: () => void;
  onCreated: (note: ProblemNote) => void;
}

const TOPIC_TO_PATTERN: Record<TopicName, { patternId: string; pattern: string }> = {
  'Arrays & Hashing': { patternId: 'hashing', pattern: 'Hash Map / Frequency Count' },
  'Two Pointers': { patternId: 'two-pointers', pattern: 'Converging Two Pointers' },
  'Sliding Window': { patternId: 'sliding-window', pattern: 'Variable Sliding Window' },
  Stack: { patternId: 'prefix-monotonic-stack', pattern: 'Monotonic / Matching Stack' },
  'Binary Search': { patternId: 'binary-search', pattern: 'Binary Search' },
  'Linked List': { patternId: 'linked-list', pattern: 'Pointer Rewiring' },
  Trees: { patternId: 'tree-recursion', pattern: 'Recursive DFS' },
  Tries: { patternId: 'tree-recursion', pattern: 'Prefix Trie' },
  'Heap / Priority Queue': { patternId: 'heaps', pattern: 'Min/Max Heap' },
  Backtracking: { patternId: 'backtracking', pattern: 'Choose / Explore / Undo' },
  Graphs: { patternId: 'bfs-dfs', pattern: 'Graph BFS / DFS' },
  'Advanced Graphs': { patternId: 'shortest-paths', pattern: 'Dijkstra / Shortest Path' },
  '1-D Dynamic Programming': { patternId: 'dp', pattern: '1-D State Transition' },
  '2-D Dynamic Programming': { patternId: 'dp', pattern: '2-D DP Table' },
  Greedy: { patternId: 'greedy', pattern: 'Greedy Local Choice' },
  Intervals: { patternId: 'intervals', pattern: 'Sort by Start / Sweep' },
  'Math & Geometry': { patternId: 'bit-math', pattern: 'Matrix / Arithmetic' },
  'Bit Manipulation': { patternId: 'bit-math', pattern: 'Bitwise Trick' },
};

export function CustomProblemModal({
  isOpen,
  initialName = '',
  onClose,
  onCreated,
}: CustomProblemModalProps) {
  const [mode, setMode] = useState<'ai' | 'manual'>('ai');
  const [problem, setProblem] = useState(initialName);
  const [details, setDetails] = useState('');
  const [manualTopic, setManualTopic] = useState<TopicName>('Arrays & Hashing');
  const [manualDifficulty, setManualDifficulty] = useState<DifficultyTier>('Medium');
  const [manualSimpleDesc, setManualSimpleDesc] = useState('');
  const [manualStepsText, setManualStepsText] = useState('');
  const [manualCode, setManualCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setProblem(initialName);
      setDetails('');
      setManualSimpleDesc('');
      setManualStepsText('');
      setManualCode('');
      setError(null);
    }
  }, [isOpen, initialName]);

  if (!isOpen) return null;

  const handleSubmitAi = async (e: React.FormEvent) => {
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

  const handleSubmitManual = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = problem.trim();
    if (!trimmed) {
      setError('Please enter a problem name.');
      return;
    }
    const meta = TOPIC_TO_PATTERN[manualTopic];
    const parsedSteps = manualStepsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const steps =
      parsedSteps.length > 0
        ? parsedSteps
        : [
            'Read the input and write down a tiny example by hand.',
            `Apply the ${meta.pattern} pattern step by step.`,
            'Handle empty, single-element, or boundary cases.',
          ];

    const pythonCode =
      manualCode.trim() ||
      `def solve(nums):\n    # Step 1: Write your ${meta.pattern} logic here\n    # Step 2: Return the final answer\n    pass`;

    const created: ProblemNote = {
      id: `${slugifyProblemName(trimmed)}-${Date.now().toString(36)}`,
      name: trimmed,
      topic: manualTopic,
      patternId: meta.patternId,
      pattern: meta.pattern,
      difficulty: manualDifficulty,
      simpleDescription:
        manualSimpleDesc.trim() ||
        `Practice card for "${trimmed}" under ${manualTopic}. Add your own plain-English example and test cases.`,
      easySteps: steps,
      keyInsight:
        manualSimpleDesc.trim() ||
        `Break "${trimmed}" down using ${meta.pattern}.`,
      hints: [
        `Think about how ${manualTopic} problems track seen state.`,
        `Use ${meta.pattern} to avoid repeated scanning.`,
        steps[0],
      ],
      pythonTools: ['dict', 'set', 'enumerate'],
      targetComplexity: 'Time O(n) · Space O(n)',
      commonMistakes: [
        'Forgetting empty or single-element edge cases.',
        'Updating state before checking the termination condition.',
      ],
      relatedProblems: ['Two Sum', 'Contains Duplicate'],
      memoryTrick: `${meta.pattern} keeps "${trimmed}" clean and linear.`,
      solution: pythonCode,
      solutions: [
        {
          title: 'Way 1: Custom Python 3 Notes',
          complexity: 'Time O(n) · Space O(n)',
          code: pythonCode,
        },
      ],
      isCustom: true,
    };

    onCreated(created);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-problem-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[1px]"
    >
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="custom-problem-title" className="font-display text-lg font-semibold text-slate-900">
              Build Multi-Language Study Notes
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Generate a full Python 3, C &amp; C++ study card or build your own blank card offline.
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

        {/* Mode Toggle */}
        <div
          role="group"
          aria-label="Creation mode"
          className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg"
        >
          <button
            type="button"
            onClick={() => {
              setMode('ai');
              setError(null);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              mode === 'ai'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Generate Notes
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('manual');
              setError(null);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              mode === 'manual'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Create Manually (Offline)
          </button>
        </div>

        {mode === 'ai' ? (
          <form onSubmit={handleSubmitAi} className="space-y-4">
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
        ) : (
          <form onSubmit={handleSubmitManual} className="space-y-3.5">
            <div className="space-y-1.5">
              <label htmlFor="manual-problem-name" className="block text-xs font-semibold text-slate-700">
                Problem Name
              </label>
              <input
                id="manual-problem-name"
                type="text"
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="e.g. Subarray Sum Equals K"
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white min-h-[40px]"
                autoFocus
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="manual-topic" className="block text-xs font-semibold text-slate-700">
                  Topic
                </label>
                <select
                  id="manual-topic"
                  value={manualTopic}
                  onChange={(e) => setManualTopic(e.target.value as TopicName)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white min-h-[40px]"
                >
                  {TOPIC_ORDER.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="manual-difficulty" className="block text-xs font-semibold text-slate-700">
                  Difficulty
                </label>
                <select
                  id="manual-difficulty"
                  value={manualDifficulty}
                  onChange={(e) => setManualDifficulty(e.target.value as DifficultyTier)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white min-h-[40px]"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="manual-simple-desc" className="block text-xs font-semibold text-slate-700">
                In Simple English
              </label>
              <textarea
                id="manual-simple-desc"
                rows={2}
                value={manualSimpleDesc}
                onChange={(e) => setManualSimpleDesc(e.target.value)}
                placeholder="Explain what the problem asks in 1-2 plain sentences..."
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="manual-steps" className="block text-xs font-semibold text-slate-700">
                Steps to Solve (one per line, optional)
              </label>
              <textarea
                id="manual-steps"
                rows={2}
                value={manualStepsText}
                onChange={(e) => setManualStepsText(e.target.value)}
                placeholder="Keep a running prefix sum&#10;Look up prefix - k in a dict"
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="manual-code" className="block text-xs font-semibold text-slate-700">
                Python 3 Code (optional)
              </label>
              <textarea
                id="manual-code"
                rows={3}
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value)}
                spellCheck={false}
                placeholder="def subarraySum(nums, k): ..."
                className="w-full px-3.5 py-2 font-mono text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white"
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
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg min-h-[40px]"
              >
                Save Custom Card
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
