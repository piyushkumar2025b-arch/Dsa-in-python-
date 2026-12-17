import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Code2,
  Copy,
  Eye,
  EyeOff,
  Pause,
  Play,
  RotateCcw,
  Star,
  WrapText,
} from 'lucide-react';
import { TOPIC_SYNTAX_MAP } from '../data/topicSyntax';
import type { CodeLanguage, ProblemNote, ProblemProgress } from '../types/dsa';
import {
  formatStudyNoteAsText,
  formatTimerSeconds,
  getLanguageLabel,
  getNoteSolutions,
  sortSolutionsByPreference,
} from '../utils/studyLogic';
import { InlineCodeText } from './InlineCodeText';
import { CodeBlock } from './PythonCode';

interface ProblemNavRef {
  id: string;
  name: string;
}

interface StudyNoteSheetProps {
  note: ProblemNote;
  progress: ProblemProgress;
  codeLanguage: CodeLanguage;
  prevProblem?: ProblemNavRef | null;
  nextProblem?: ProblemNavRef | null;
  nextUnsolved?: ProblemNavRef | null;
  onChangeLanguage: (lang: CodeLanguage) => void;
  onToggleSolved: () => void;
  onToggleStarred?: () => void;
  onSelectRelated: (problemName: string) => void;
  onSelectProblemId?: (id: string) => void;
  onOpenTopicSyntax?: (topic: string) => void;
}

const DEFAULT_TIMER_SECONDS = 25 * 60;

const LANGUAGE_OPTIONS: { id: CodeLanguage; label: string }[] = [
  { id: 'python', label: 'Python 3' },
  { id: 'c', label: 'C' },
  { id: 'cpp', label: 'C++' },
];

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
  codeLanguage,
  prevProblem,
  nextProblem,
  nextUnsolved,
  onChangeLanguage,
  onToggleSolved,
  onToggleStarred,
  onSelectRelated,
  onSelectProblemId,
  onOpenTopicSyntax,
}: StudyNoteSheetProps) {
  const [revealedHints, setRevealedHints] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);
  const [showSolution, setShowSolution] = useState(true);
  const [showEasySteps, setShowEasySteps] = useState(true);
  const [easiestFirst, setEasiestFirst] = useState(true);
  const [activeApproachIdx, setActiveApproachIdx] = useState(0);
  const [wrapCode, setWrapCode] = useState(false);
  const [showTopicTemplate, setShowTopicTemplate] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedTopicCode, setCopiedTopicCode] = useState(false);

  // 25-minute practice timer
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_TIMER_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);

  const rawApproaches = useMemo(
    () => getNoteSolutions(note, codeLanguage),
    [note, codeLanguage],
  );
  const approaches = useMemo(
    () => sortSolutionsByPreference(rawApproaches, easiestFirst),
    [rawApproaches, easiestFirst],
  );
  const activeApproach = approaches[activeApproachIdx] ?? approaches[0];

  const topicSyntax = TOPIC_SYNTAX_MAP[note.topic];
  const activeTopicSyntax =
    codeLanguage === 'c'
      ? topicSyntax?.c ?? topicSyntax
      : codeLanguage === 'cpp'
        ? topicSyntax?.cpp ?? topicSyntax
        : topicSyntax;

  // Reset hints, timer, and copy badges when switching problems
  useEffect(() => {
    setRevealedHints([false, false, false]);
    setShowSolution(true);
    setShowEasySteps(true);
    setActiveApproachIdx(0);
    setShowTopicTemplate(false);
    setSecondsLeft(DEFAULT_TIMER_SECONDS);
    setTimerRunning(false);
    setCopiedNote(false);
    setCopiedCode(false);
    setCopiedTopicCode(false);
  }, [note.id]);

  // Reset approach tab index when language or sort order changes
  useEffect(() => {
    setActiveApproachIdx(0);
    setCopiedCode(false);
    setCopiedTopicCode(false);
  }, [codeLanguage, easiestFirst]);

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
    const ok = await copyTextWithFallback(formatStudyNoteAsText(note, codeLanguage));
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
    if (!activeTopicSyntax?.code) return;
    const ok = await copyTextWithFallback(activeTopicSyntax.code);
    if (ok) {
      setCopiedTopicCode(true);
      window.setTimeout(() => setCopiedTopicCode(false), 1800);
    }
  };

  const isSelfTestMode = !showEasySteps && !showSolution;

  const setStudyMode = (mode: 'guided' | 'selftest') => {
    if (mode === 'selftest') {
      setShowEasySteps(false);
      setShowSolution(false);
      setRevealedHints([false, false, false]);
    } else {
      setShowEasySteps(true);
      setShowSolution(true);
    }
  };

  const scrollToPostSolve = () => {
    const el = document.getElementById('post-solve-panel');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const hintLabels = [
    'Hint 1 (gentle)',
    'Hint 2 (stronger)',
    'Hint 3 (almost there)',
  ];

  const langGotchaPrefix =
    codeLanguage === 'c' ? 'C Gotcha:' : codeLanguage === 'cpp' ? 'C++ Gotcha:' : 'Python Gotcha:';

  return (
    <article className="bg-white border border-slate-200/90 rounded-2xl shadow-[0_1px_3px_rgba(15,23,42,0.03)] p-5 md:p-8 space-y-7">
      {/* Header: Clean Title + Single Primary CTA + Utility Bar */}
      <header className="space-y-4 pb-5 border-b border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="font-medium text-slate-700">{note.topic}</span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  note.difficulty === 'Easy'
                    ? 'font-medium text-emerald-700'
                    : note.difficulty === 'Medium'
                      ? 'font-medium text-amber-700'
                      : 'font-medium text-rose-700'
                }
              >
                {note.difficulty}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-blue-800">{note.pattern}</span>
            </div>
            <h1 className="font-display text-2xl md:text-[30px] leading-tight font-bold tracking-tight text-slate-900 text-balance">
              {note.name}
            </h1>
          </div>

          <button
            type="button"
            onClick={onToggleSolved}
            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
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

        {/* Workspace Toolbar: Study Mode + Timer + Star + Copy Notes */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Study mode"
              className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg"
            >
              <button
                type="button"
                aria-pressed={!isSelfTestMode}
                onClick={() => setStudyMode('guided')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  !isSelfTestMode
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Guided
              </button>
              <button
                type="button"
                aria-pressed={isSelfTestMode}
                onClick={() => setStudyMode('selftest')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  isSelfTestMode
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Self-Test
              </button>
            </div>

            {progress.solved && (
              <button
                type="button"
                onClick={scrollToPostSolve}
                className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-900 hover:underline whitespace-nowrap"
              >
                Your Solved Notes
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* 25m practice timer */}
            <div className="flex items-center gap-1 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg min-h-[38px]">
              <span
                aria-label="Practice timer"
                className="font-mono text-xs font-medium text-slate-800 tabular-nums w-11 text-center"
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

            {onToggleStarred && (
              <button
                type="button"
                onClick={onToggleStarred}
                aria-pressed={Boolean(progress.starred)}
                aria-label={progress.starred ? 'Remove bookmark' : 'Bookmark problem'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap min-h-[38px] ${
                  progress.starred
                    ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Star
                  className={`w-3.5 h-3.5 ${progress.starred ? 'fill-amber-500 text-amber-500' : ''}`}
                />
                {progress.starred ? 'Starred' : 'Star'}
              </button>
            )}

            <button
              type="button"
              onClick={handleCopyNote}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap min-h-[38px]"
            >
              <Copy className="w-3.5 h-3.5" />
              {copiedNote ? 'Copied' : 'Copy Notes'}
            </button>
          </div>
        </div>
      </header>

      {/* Above-the-Fold Summary Strip: Single quiet surface split by hairline divider */}
      <section
        aria-label="Problem Summary"
        className="bg-slate-50/85 rounded-xl p-5 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="lg:col-span-2 space-y-4">
          <div className="space-y-1.5">
            <h2 className="text-xs font-semibold text-slate-600">
              In Simple English
            </h2>
            <p className="text-[15px] leading-relaxed text-slate-900">
              {note.simpleDescription || note.keyInsight}
            </p>
          </div>
          {note.simpleDescription && (
            <div className="pt-3.5 border-t border-slate-200/80 space-y-1">
              <h2 className="text-xs font-semibold text-slate-600">
                Key Insight
              </h2>
              <p className="text-sm leading-relaxed text-slate-700">
                {note.keyInsight}
              </p>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-slate-200/80 lg:pt-0 lg:border-t-0 lg:border-l lg:pl-6 space-y-4">
          <div className="space-y-1">
            <h2 className="text-xs font-semibold text-slate-600">
              Target Complexity
            </h2>
            <p className="font-mono text-sm font-medium text-slate-900 tabular-nums">
              {note.targetComplexity}
            </p>
          </div>
          <div className="pt-3.5 border-t border-slate-200/80 space-y-1">
            <h2 className="text-xs font-semibold text-slate-600">
              One-Line Memory Trick
            </h2>
            <p className="text-sm font-medium text-slate-800 leading-relaxed">
              {note.memoryTrick}
            </p>
          </div>
        </div>
      </section>

      {/* Steps to Solve in Easy Saying */}
      {(note.easySteps?.length ?? 0) > 0 && (
        <section aria-label="Steps to Solve" className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xs font-semibold text-slate-600">
              Steps to Solve (Easy Saying)
            </h2>
            <button
              type="button"
              aria-expanded={showEasySteps}
              onClick={() => setShowEasySteps((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 hover:underline whitespace-nowrap"
            >
              {showEasySteps ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  Hide Steps
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  Show Steps
                </>
              )}
            </button>
          </div>

          {showEasySteps ? (
            <ol className="divide-y divide-slate-100 border-y border-slate-200/80">
              {note.easySteps!.map((step, idx) => (
                <li key={`${note.id}-step-${idx}`} className="py-3 flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-blue-50 text-blue-700 font-mono text-xs font-semibold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-slate-800">{step}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-xs text-slate-500 py-3 border-y border-slate-200/80">
              Steps hidden for blind practice — use Hint Levels below if you get stuck.
            </p>
          )}
        </section>
      )}

      {/* Progressive Hint Levels */}
      <section aria-label="Progressive Hints" className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xs font-semibold text-slate-600">
            Hint Levels
          </h2>
          <button
            type="button"
            onClick={toggleAllHints}
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 hover:underline whitespace-nowrap"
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
        </div>

        <div className="divide-y divide-slate-100 border-y border-slate-200/80">
          {([0, 1, 2] as const).map((idx) => {
            const isOpen = revealedHints[idx];
            return (
              <div
                key={hintLabels[idx]}
                className="py-3"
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
        </div>
      </section>

      {/* Primary Code Workbench: Python 3 | C | C++ + Approach Tabs */}
      <section aria-label="Multi-Language Code Solutions" className="pt-4 border-t border-slate-100 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xs font-semibold text-slate-600">
              Code Solutions
            </h2>

            {/* Language Switcher */}
            <div
              role="tablist"
              aria-label="Solution programming language"
              className="flex items-center p-0.5 bg-slate-100 rounded-lg"
            >
              {LANGUAGE_OPTIONS.map((lang) => {
                const isSelected = codeLanguage === lang.id;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onChangeLanguage(lang.id)}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Approach ordering toggle */}
            {approaches.length > 1 && (
              <div
                role="group"
                aria-label="Approach order"
                className="flex items-center p-0.5 bg-slate-100 rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => setEasiestFirst(true)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
                    easiestFirst
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Easiest first
                </button>
                <button
                  type="button"
                  onClick={() => setEasiestFirst(false)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
                    !easiestFirst
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Way 1–{approaches.length}
                </button>
              </div>
            )}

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
          </div>
        </div>

        {!showSolution ? (
          <div className="flex flex-wrap items-center justify-between gap-3 border border-slate-200 rounded-lg px-4 py-3 bg-slate-50/70">
            <span className="text-xs text-slate-600">
              {approaches.length} {getLanguageLabel(codeLanguage)}{' '}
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
        ) : approaches.length > 0 && activeApproach ? (
          <div className="space-y-2.5">
            {/* Selectable approach tabs */}
            <div
              role="tablist"
              aria-label={`${getLanguageLabel(codeLanguage)} solution approaches`}
              className="flex flex-wrap items-center gap-1.5"
            >
              {approaches.map((approach, idx) => {
                const isActive = idx === activeApproachIdx;
                return (
                  <button
                    key={`${codeLanguage}-${approach.title}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveApproachIdx(idx);
                      setCopiedCode(false);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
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

            {approaches.length > 1 && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 px-0.5 tabular-nums">
                {approaches.map((approach, idx) => (
                  <span
                    key={`cmp-${approach.title}`}
                    className={idx === activeApproachIdx ? 'font-semibold text-slate-800' : ''}
                  >
                    {approach.title.split(':')[0]}: {approach.complexity}
                  </span>
                ))}
              </div>
            )}

            {/* High-contrast syntax-highlighted multi-language code frame */}
            <div className="bg-[#0B1120] border border-slate-800 rounded-xl overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-b border-slate-800 bg-slate-950/70">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-sky-300">
                    {getLanguageLabel(codeLanguage)}
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="font-mono text-xs text-slate-300 tabular-nums">
                    {activeApproach.complexity}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={wrapCode}
                    onClick={() => setWrapCode((prev) => !prev)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                      wrapCode
                        ? 'text-sky-200 bg-slate-800 border-sky-500/50'
                        : 'text-slate-300 bg-slate-900 border-slate-700 hover:bg-slate-800'
                    }`}
                  >
                    <WrapText className="w-3.5 h-3.5" />
                    {wrapCode ? 'Wrapped' : 'Wrap'}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-100 bg-slate-800 border border-slate-700 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copiedCode ? 'Copied' : 'Copy Code'}
                  </button>
                </div>
              </div>
              <CodeBlock
                language={codeLanguage}
                code={activeApproach.code}
                wrapLines={wrapCode}
              />
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-500 py-2">
            No {getLanguageLabel(codeLanguage)} approaches available for this custom problem yet.
          </p>
        )}
      </section>

      {/* Language-Aware Topic Syntax & Tools */}
      {activeTopicSyntax && (
        <section aria-label="Topic Syntax and Tools" className="pt-4 border-t border-slate-100 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xs font-semibold text-slate-600">
              Topic Syntax &amp; Tools · {getLanguageLabel(codeLanguage)}
            </h2>
            {onOpenTopicSyntax && (
              <button
                type="button"
                onClick={() => onOpenTopicSyntax(note.topic)}
                className="text-xs font-medium text-blue-700 hover:text-blue-900 hover:underline whitespace-nowrap"
              >
                All 18 Topics
              </button>
            )}
          </div>

          {codeLanguage === 'python' && note.pythonTools.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {note.pythonTools.map((tool) => (
                <code
                  key={tool}
                  className="font-mono text-xs bg-slate-100 text-slate-800 px-2.5 py-0.5 rounded-md border border-slate-200"
                >
                  {tool}
                </code>
              ))}
            </div>
          )}

          <p className="text-sm font-medium text-slate-900">{activeTopicSyntax.summary}</p>
          <ul className="list-disc pl-5 space-y-1 text-xs leading-relaxed text-slate-700">
            {activeTopicSyntax.syntaxPoints.map((pt) => (
              <li key={pt}>
                <InlineCodeText text={pt} />
              </li>
            ))}
          </ul>

          <div className="bg-amber-50/70 border border-amber-200 rounded-lg px-3.5 py-2 text-xs text-amber-950">
            <span className="font-semibold">{langGotchaPrefix}</span>{' '}
            <InlineCodeText text={activeTopicSyntax.gotcha} tone="amber" />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              aria-expanded={showTopicTemplate}
              onClick={() => setShowTopicTemplate((open) => !open)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap"
            >
              <Code2 className="w-3.5 h-3.5" />
              {showTopicTemplate
                ? `Hide ${getLanguageLabel(codeLanguage)} Template`
                : `Show ${getLanguageLabel(codeLanguage)} Template`}
            </button>
          </div>

          {showTopicTemplate && (
            <div className="bg-[#0B1120] border border-slate-800 rounded-xl overflow-hidden">
              <div className="flex items-center justify-between gap-3 px-4 py-2 border-b border-slate-800 bg-slate-950/70">
                <span className="font-mono text-xs text-slate-300">
                  {getLanguageLabel(codeLanguage)} · {note.topic} Template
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
              <CodeBlock
                language={codeLanguage}
                code={activeTopicSyntax.code}
                showLineNumbers={false}
              />
            </div>
          )}
        </section>
      )}

      {/* Bottom 2-Column Section: Common Mistakes & Related Problems */}
      <section aria-label="Common Mistakes and Related Problems" className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <h2 className="text-xs font-semibold text-slate-600">
            Common Mistakes
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
            {note.commonMistakes.map((mistake) => (
              <li key={mistake}>{mistake}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <h2 className="text-xs font-semibold text-slate-600">
            Related Problems
          </h2>
          <div className="flex flex-col items-start gap-1.5">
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
          </div>
        </div>
      </section>

      {/* Problem Stepper Footer: Previous / Next Unsolved / Next */}
      {onSelectProblemId && (prevProblem || nextProblem || nextUnsolved) && (
        <nav
          aria-label="Problem navigation"
          className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            {prevProblem ? (
              <button
                type="button"
                onClick={() => onSelectProblemId(prevProblem.id)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap min-h-[40px]"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="max-w-[160px] truncate">Prev: {prevProblem.name}</span>
              </button>
            ) : (
              <span />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {nextUnsolved && nextUnsolved.id !== nextProblem?.id && (
              <button
                type="button"
                onClick={() => onSelectProblemId(nextUnsolved.id)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-blue-700 bg-blue-50/70 border border-blue-200 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap min-h-[40px]"
              >
                <span className="max-w-[180px] truncate">Next Unsolved: {nextUnsolved.name}</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
            {nextProblem && (
              <button
                type="button"
                onClick={() => onSelectProblemId(nextProblem.id)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap min-h-[40px]"
              >
                <span className="max-w-[160px] truncate">Next: {nextProblem.name}</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </nav>
      )}
    </article>
  );
}
