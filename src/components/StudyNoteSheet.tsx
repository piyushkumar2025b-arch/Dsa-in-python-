import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  Eye,
  EyeOff,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { TOPIC_SYNTAX_MAP } from '../data/topicSyntax';
import type { ProblemNote, ProblemProgress } from '../types/dsa';
import {
  formatStudyNoteAsText,
  formatTimerSeconds,
  getNoteSolutions,
} from '../utils/studyLogic';
import { InlineCodeText } from './InlineCodeText';
import { PythonCode } from './PythonCode';

interface StudyNoteSheetProps {
  note: ProblemNote;
  progress: ProblemProgress;
  onToggleSolved: () => void;
  onSelectRelated: (problemName: string) => void;
  onOpenTopicSyntax?: (topic: string) => void;
}

const DEFAULT_TIMER_SECONDS = 25 * 60;

async function copyTextWithFallback(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback for sandboxed iframes
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function StudyNoteSheet({
  note,
  progress,
  onToggleSolved,
  onSelectRelated,
  onOpenTopicSyntax,
}: StudyNoteSheetProps) {
  const [revealedHints, setRevealedHints] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);
  const [showSolution, setShowSolution] = useState(true);
  const [activeApproachIdx, setActiveApproachIdx] = useState(0);
  const [showTopicTemplate, setShowTopicTemplate] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedTopicCode, setCopiedTopicCode] = useState(false);

  // 25-minute practice timer
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_TIMER_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);

  const approaches = getNoteSolutions(note);
  const activeApproach = approaches[activeApproachIdx] ?? approaches[0];
  const topicSyntax = TOPIC_SYNTAX_MAP[note.topic];

  // Reset hints, timer, and copy badges when switching problems; keep solution visible by default
  useEffect(() => {
    setRevealedHints([false, false, false]);
    setShowSolution(true);
    setActiveApproachIdx(0);
    setShowTopicTemplate(false);
    setSecondsLeft(DEFAULT_TIMER_SECONDS);
    setTimerRunning(false);
    setCopiedNote(false);
    setCopiedCode(false);
    setCopiedTopicCode(false);
  }, [note.id]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const revealHint = (index: 0 | 1 | 2) => {
    setRevealedHints((prev) => {
      const next: [boolean, boolean, boolean] = [...prev];
      next[index] = true;
      return next;
    });
  };

  const allHintsShown = revealedHints.every(Boolean);

  const toggleAllHints = () => {
    setRevealedHints(allHintsShown ? [false, false, false] : [true, true, true]);
  };

  const handleCopyNote = async () => {
    const ok = await copyTextWithFallback(formatStudyNoteAsText(note));
    if (ok) {
      setCopiedNote(true);
      window.setTimeout(() => setCopiedNote(false), 1800);
    }
  };

  const handleCopyCode = async () => {
    if (!activeApproach?.code) return;
    const ok = await copyTextWithFallback(activeApproach.code);
    if (ok) {
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    }
  };

  const handleCopyTopicCode = async () => {
    if (!topicSyntax?.code) return;
    const ok = await copyTextWithFallback(topicSyntax.code);
    if (ok) {
      setCopiedTopicCode(true);
      window.setTimeout(() => setCopiedTopicCode(false), 1800);
    }
  };

  const hintLabels = [
    'Hint 1 (gentle)',
    'Hint 2 (stronger)',
    'Hint 3 (almost there)',
  ];

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 md:p-8">
      {/* Header: Title + Unboxed metadata + Action Controls */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{note.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{note.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span>{note.pattern}</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {note.name}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* 25m practice timer */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg min-h-[40px]">
            <span
              aria-label="Practice timer"
              className="font-mono text-sm font-medium text-slate-800 tabular-nums w-12"
            >
              {formatTimerSeconds(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              aria-label={timerRunning ? 'Pause 25m Timer' : 'Start 25m Timer'}
              className="p-1.5 text-slate-600 hover:text-slate-900 rounded transition-colors"
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(DEFAULT_TIMER_SECONDS);
              }}
              aria-label="Reset timer"
              className="p-1.5 text-slate-500 hover:text-slate-900 rounded transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyNote}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap min-h-[40px]"
          >
            <Copy className="w-3.5 h-3.5" />
            {copiedNote ? 'Copied' : 'Copy Notes'}
          </button>

          <button
            type="button"
            onClick={onToggleSolved}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[40px] ${
              progress.solved
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {progress.solved ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                Solved
              </>
            ) : (
              <>
                <Circle className="w-4 h-4" />
                Mark as Solved
              </>
            )}
          </button>
        </div>
      </div>

      {/* Structured Study Notes Body */}
      <dl className="divide-y divide-slate-100">
        <div className="py-3 grid grid-cols-1 md:grid-cols-4 gap-1.5 md:gap-6">
          <dt className="text-xs font-semibold tracking-wide text-slate-500">PROBLEM</dt>
          <dd className="md:col-span-3 text-sm font-medium text-slate-900">{note.name}</dd>
        </div>

        <div className="py-3 grid grid-cols-1 md:grid-cols-4 gap-1.5 md:gap-6">
          <dt className="text-xs font-semibold tracking-wide text-slate-500">TOPIC</dt>
          <dd className="md:col-span-3 text-sm text-slate-800">{note.topic}</dd>
        </div>

        <div className="py-3 grid grid-cols-1 md:grid-cols-4 gap-1.5 md:gap-6">
          <dt className="text-xs font-semibold tracking-wide text-slate-500">PATTERN</dt>
          <dd className="md:col-span-3 text-sm font-medium text-blue-800">{note.pattern}</dd>
        </div>

        <div className="py-3 grid grid-cols-1 md:grid-cols-4 gap-1.5 md:gap-6">
          <dt className="text-xs font-semibold tracking-wide text-slate-500">KEY INSIGHT</dt>
          <dd className="md:col-span-3 text-[15px] leading-relaxed text-slate-800">
            {note.keyInsight}
          </dd>
        </div>

        {/* Progressive Hint Levels */}
        <div className="py-3.5 grid grid-cols-1 md:grid-cols-4 gap-2.5 md:gap-6">
          <dt className="flex md:flex-col items-center md:items-start justify-between md:justify-start gap-2">
            <span className="text-xs font-semibold tracking-wide text-slate-500">HINT LEVELS</span>
            <button
              type="button"
              onClick={toggleAllHints}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 hover:underline"
            >
              {allHintsShown ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  Hide Hints
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  Reveal All
                </>
              )}
            </button>
          </dt>
          <dd className="md:col-span-3 space-y-2">
            {([0, 1, 2] as const).map((idx) => {
              const isOpen = revealedHints[idx];
              return (
                <div
                  key={hintLabels[idx]}
                  className="border border-slate-200 rounded-lg px-3.5 py-2.5 bg-slate-50/60"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-slate-700">
                      {hintLabels[idx]}
                    </span>
                    {!isOpen && (
                      <button
                        type="button"
                        onClick={() => revealHint(idx)}
                        className="px-3 py-1 text-xs font-medium text-blue-700 bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50 rounded-md transition-colors whitespace-nowrap"
                      >
                        Reveal Hint {idx + 1}
                      </button>
                    )}
                  </div>
                  {isOpen && (
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                      {note.hints[idx]}
                    </p>
                  )}
                </div>
              );
            })}
          </dd>
        </div>

        {/* Python Code Solutions (multiple real commented approaches shown by default) */}
        {approaches.length > 0 && activeApproach && (
          <div className="py-3.5 grid grid-cols-1 md:grid-cols-4 gap-2.5 md:gap-6">
            <dt className="flex md:flex-col items-center md:items-start justify-between md:justify-start gap-2">
              <span className="text-xs font-semibold tracking-wide text-slate-500">
                PYTHON CODE SOLUTIONS
              </span>
              {showSolution && (
                <button
                  type="button"
                  onClick={() => setShowSolution(false)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 hover:underline whitespace-nowrap"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  Hide Solution
                </button>
              )}
            </dt>
            <dd className="md:col-span-3 space-y-2.5">
              {!showSolution ? (
                <div className="flex flex-wrap items-center justify-between gap-3 border border-slate-200 rounded-lg px-4 py-2.5 bg-slate-50/70">
                  <span className="text-xs text-slate-600">
                    {approaches.length} Python code{' '}
                    {approaches.length === 1 ? 'solution' : 'solutions'} hidden — click to show again.
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSolution(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50 rounded-md transition-colors whitespace-nowrap"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    Reveal Solution
                  </button>
                </div>
              ) : (
                <>
                  {/* Selectable approach tabs */}
                  <div
                    role="tablist"
                    aria-label="Python solution approaches"
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {approaches.map((approach, idx) => {
                      const isActive = idx === activeApproachIdx;
                      return (
                        <button
                          key={approach.title}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => {
                            setActiveApproachIdx(idx);
                            setCopiedCode(false);
                          }}
                          className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                            isActive
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                          }`}
                        >
                          {approach.title}
                        </button>
                      );
                    })}
                  </div>

                  {/* High-contrast syntax-highlighted Python code block */}
                  <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2 border-b border-slate-800 bg-slate-950/60">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[11px] font-semibold text-sky-300">
                          Python 3
                        </span>
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                        <span className="font-mono text-xs text-slate-300 tabular-nums">
                          {activeApproach.complexity}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-100 bg-slate-800 border border-slate-700 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        {copiedCode ? 'Copied' : 'Copy Code'}
                      </button>
                    </div>
                    <PythonCode code={activeApproach.code} />
                  </div>
                </>
              )}
            </dd>
          </div>
        )}

        <div className="py-3 grid grid-cols-1 md:grid-cols-4 gap-1.5 md:gap-6">
          <dt className="text-xs font-semibold tracking-wide text-slate-500">PYTHON TOOLS</dt>
          <dd className="md:col-span-3 flex flex-wrap gap-2">
            {note.pythonTools.map((tool) => (
              <code
                key={tool}
                className="font-mono text-xs bg-slate-100 text-slate-800 px-2.5 py-0.5 rounded border border-slate-200"
              >
                {tool}
              </code>
            ))}
          </dd>
        </div>

        {topicSyntax && (
          <div className="py-3.5 grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-6">
            <dt className="flex md:flex-col items-center md:items-start justify-between md:justify-start gap-2">
              <span className="text-xs font-semibold tracking-wide text-slate-500">
                TOPIC PYTHON SYNTAX
              </span>
              {onOpenTopicSyntax && (
                <button
                  type="button"
                  onClick={() => onOpenTopicSyntax(note.topic)}
                  className="text-xs font-medium text-blue-700 hover:text-blue-900 hover:underline whitespace-nowrap text-left"
                >
                  All 18 Topics
                </button>
              )}
            </dt>
            <dd className="md:col-span-3 space-y-2.5">
              <p className="text-sm font-medium text-slate-900">{topicSyntax.summary}</p>
              <ul className="list-disc pl-5 space-y-1 text-xs leading-relaxed text-slate-700">
                {topicSyntax.syntaxPoints.map((pt) => (
                  <li key={pt}>
                    <InlineCodeText text={pt} />
                  </li>
                ))}
              </ul>
              <div className="bg-amber-50/70 border border-amber-200 rounded-lg px-3.5 py-2 text-xs text-amber-950">
                <span className="font-semibold">Python Gotcha:</span>{' '}
                <InlineCodeText text={topicSyntax.gotcha} tone="amber" />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  aria-expanded={showTopicTemplate}
                  onClick={() => setShowTopicTemplate((open) => !open)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  {showTopicTemplate ? 'Hide Topic Template' : 'Show Topic Template'}
                </button>
              </div>

              {showTopicTemplate && (
                <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
                  <div className="flex items-center justify-between gap-3 px-3.5 py-2 border-b border-slate-800 bg-slate-950/60">
                    <span className="font-mono text-xs text-slate-300">
                      Python 3 · {topicSyntax.topic} Template
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyTopicCode}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-100 bg-slate-800 border border-slate-700 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      {copiedTopicCode ? 'Copied' : 'Copy Code'}
                    </button>
                  </div>
                  <PythonCode code={topicSyntax.code} showLineNumbers={false} />
                </div>
              )}
            </dd>
          </div>
        )}

        <div className="py-3 grid grid-cols-1 md:grid-cols-4 gap-1.5 md:gap-6">
          <dt className="text-xs font-semibold tracking-wide text-slate-500">
            TARGET COMPLEXITY
          </dt>
          <dd className="md:col-span-3 font-mono text-sm text-slate-900 tabular-nums">
            {note.targetComplexity}
          </dd>
        </div>

        <div className="py-3 grid grid-cols-1 md:grid-cols-4 gap-1.5 md:gap-6">
          <dt className="text-xs font-semibold tracking-wide text-slate-500">COMMON MISTAKES</dt>
          <dd className="md:col-span-3">
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
              {note.commonMistakes.map((mistake) => (
                <li key={mistake}>{mistake}</li>
              ))}
            </ul>
          </dd>
        </div>

        <div className="py-3 grid grid-cols-1 md:grid-cols-4 gap-1.5 md:gap-6">
          <dt className="text-xs font-semibold tracking-wide text-slate-500">RELATED PROBLEMS</dt>
          <dd className="md:col-span-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {note.relatedProblems.map((rel) => (
              <button
                key={rel}
                type="button"
                onClick={() => onSelectRelated(rel)}
                className="text-sm font-medium text-blue-700 hover:text-blue-900 hover:underline text-left"
              >
                {rel}
              </button>
            ))}
          </dd>
        </div>

        <div className="pt-3.5 grid grid-cols-1 md:grid-cols-4 gap-1.5 md:gap-6">
          <dt className="text-xs font-semibold tracking-wide text-slate-500">
            ONE-LINE MEMORY TRICK
          </dt>
          <dd className="md:col-span-3">
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-900">
              {note.memoryTrick}
            </div>
          </dd>
        </div>
      </dl>
    </article>
  );
}
