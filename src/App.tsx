import { useEffect, useMemo, useState } from 'react';
import { ListFilter, X } from 'lucide-react';
import { CORE_PROBLEMS } from './data/dsaCatalog';
import type { AppView, CodeLanguage, ProblemNote, ProblemProgress } from './types/dsa';
import {
  countSolvedToday,
  createEmptyProgress,
  getAdjacentProblems,
  getDueReviews,
  type ReviewStage,
} from './utils/studyLogic';
import { TopNav } from './components/TopNav';
import { ProblemSidebar } from './components/ProblemSidebar';
import { StudyNoteSheet } from './components/StudyNoteSheet';
import { PostSolvePanel } from './components/PostSolvePanel';
import { PatternRoadmapView } from './components/PatternRoadmapView';
import { PythonToolkitView } from './components/PythonToolkitView';
import { ReviewQueueView } from './components/ReviewQueueView';
import { CustomProblemModal } from './components/CustomProblemModal';

const STORAGE_PROGRESS_KEY = 'pydsa_progress_v1';
const STORAGE_CUSTOM_KEY = 'pydsa_custom_problems_v1';
const STORAGE_SELECTED_KEY = 'pydsa_selected_id_v1';
const STORAGE_LANG_KEY = 'pydsa_lang_v1';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function loadLanguage(): CodeLanguage {
  const saved = loadJson<string>(STORAGE_LANG_KEY, 'python');
  if (saved === 'c' || saved === 'cpp' || saved === 'python') {
    return saved;
  }
  return 'python';
}

export default function App() {
  const [customProblems, setCustomProblems] = useState<ProblemNote[]>(() =>
    loadJson<ProblemNote[]>(STORAGE_CUSTOM_KEY, []),
  );
  const [progressMap, setProgressMap] = useState<Record<string, ProblemProgress>>(() =>
    loadJson<Record<string, ProblemProgress>>(STORAGE_PROGRESS_KEY, {}),
  );
  const [selectedId, setSelectedId] = useState<string>(() =>
    loadJson<string>(STORAGE_SELECTED_KEY, 'two-sum'),
  );
  const [codeLanguage, setCodeLanguage] = useState<CodeLanguage>(loadLanguage);
  const [activeView, setActiveView] = useState<AppView>('study');
  const [syntaxFocusTopic, setSyntaxFocusTopic] = useState<string>('Arrays & Hashing');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [customModalInitialName, setCustomModalInitialName] = useState('');

  const allProblems = useMemo(
    () => [...customProblems, ...CORE_PROBLEMS],
    [customProblems],
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progressMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [progressMap]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(customProblems));
    } catch {
      // Ignore storage quota errors
    }
  }, [customProblems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SELECTED_KEY, JSON.stringify(selectedId));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, JSON.stringify(codeLanguage));
    } catch {
      // Ignore storage quota errors
    }
  }, [codeLanguage]);

  const activeProblem = useMemo(
    () => allProblems.find((p) => p.id === selectedId) ?? allProblems[0],
    [allProblems, selectedId],
  );

  const activeProgress = useMemo(
    () => progressMap[activeProblem.id] ?? createEmptyProgress(),
    [progressMap, activeProblem.id],
  );

  const solvedTodayCount = useMemo(() => countSolvedToday(progressMap), [progressMap]);
  const totalSolvedCount = useMemo(
    () => allProblems.filter((p) => progressMap[p.id]?.solved).length,
    [allProblems, progressMap],
  );
  const dueCount = useMemo(
    () => getDueReviews(allProblems, progressMap).dueNow.length,
    [allProblems, progressMap],
  );
  const adjacent = useMemo(
    () => getAdjacentProblems(allProblems, activeProblem.id, progressMap),
    [allProblems, activeProblem.id, progressMap],
  );

  const handleSelectProblem = (id: string) => {
    setSelectedId(id);
    setActiveView('study');
    setMobileDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigateView = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectRelated = (problemName: string) => {
    const match = allProblems.find(
      (p) => p.name.toLowerCase() === problemName.trim().toLowerCase(),
    );
    if (match) {
      handleSelectProblem(match.id);
    } else {
      setCustomModalInitialName(problemName);
      setCustomModalOpen(true);
    }
  };

  const handleToggleSolved = () => {
    const id = activeProblem.id;
    setProgressMap((prev) => {
      const current = prev[id] ?? createEmptyProgress();
      const nextSolved = !current.solved;
      return {
        ...prev,
        [id]: {
          ...current,
          solved: nextSolved,
          solvedAt: nextSolved ? new Date().toISOString() : null,
        },
      };
    });
  };

  const handleToggleStarred = () => {
    const id = activeProblem.id;
    setProgressMap((prev) => {
      const current = prev[id] ?? createEmptyProgress();
      return {
        ...prev,
        [id]: {
          ...current,
          starred: !current.starred,
        },
      };
    });
  };

  const handleSaveOneLiner = (text: string) => {
    const id = activeProblem.id;
    setProgressMap((prev) => {
      const current = prev[id] ?? createEmptyProgress();
      return {
        ...prev,
        [id]: {
          ...current,
          userOneLiner: text,
        },
      };
    });
  };

  const handleToggleReviewStage = (problemId: string, stage: ReviewStage) => {
    setProgressMap((prev) => {
      const current = prev[problemId] ?? createEmptyProgress();
      return {
        ...prev,
        [problemId]: {
          ...current,
          reviews: {
            ...current.reviews,
            [stage]: !current.reviews[stage],
          },
        },
      };
    });
  };

  const handleSaveReviewResult = (
    code: string,
    _feedback: string,
    currentComplexity: string,
    tip: string,
    language?: CodeLanguage,
  ) => {
    const id = activeProblem.id;
    setProgressMap((prev) => {
      const current = prev[id] ?? createEmptyProgress();
      return {
        ...prev,
        [id]: {
          ...current,
          userSolution: code,
          userSolutionLanguage: language ?? current.userSolutionLanguage ?? 'python',
          lastReviewCurrentComplexity: currentComplexity,
          lastTip: tip,
        },
      };
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if (e.key === '/' && !isEditable && !customModalOpen) {
        e.preventDefault();
        setActiveView('study');
        window.setTimeout(() => {
          document.getElementById('problem-search')?.focus();
        }, 0);
        return;
      }

      if (activeView === 'study' && !isEditable && !customModalOpen && e.altKey) {
        if (e.key === 'ArrowLeft' && adjacent.prev) {
          e.preventDefault();
          handleSelectProblem(adjacent.prev.id);
        } else if (e.key === 'ArrowRight' && adjacent.next) {
          e.preventDefault();
          handleSelectProblem(adjacent.next.id);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeView, adjacent.next, adjacent.prev, customModalOpen]);

  const handleCustomProblemCreated = (note: ProblemNote) => {
    setCustomProblems((prev) => [note, ...prev]);
    setSelectedId(note.id);
    setActiveView('study');
    setMobileDrawerOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopNav
        activeView={activeView}
        dueCount={dueCount}
        onNavigate={handleNavigateView}
        onOpenCustomModal={() => {
          setCustomModalInitialName('');
          setCustomModalOpen(true);
        }}
      />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-6 py-6">
        {activeView === 'study' && (
          <div className="flex flex-col lg:flex-row items-start gap-6">
            {/* Mobile compact toggle to open problem navigator without pushing note sheet off-screen */}
            <div className="w-full flex lg:hidden items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen((open) => !open)}
                aria-expanded={mobileDrawerOpen}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-200 rounded-lg min-h-[40px]"
              >
                {mobileDrawerOpen ? (
                  <>
                    <X className="w-4 h-4" />
                    Hide Problem List
                  </>
                ) : (
                  <>
                    <ListFilter className="w-4 h-4" />
                    Browse Problems ({allProblems.length})
                  </>
                )}
              </button>
              <span className="text-xs text-slate-600 tabular-nums">
                {solvedTodayCount} / 2 today · {totalSolvedCount}/{allProblems.length}
              </span>
            </div>

            {/* Sidebar: always visible on lg+, toggleable on mobile */}
            <div className={`${mobileDrawerOpen ? 'block' : 'hidden'} lg:block w-full lg:w-auto lg:sticky lg:top-20 lg:shrink-0`}>
              <ProblemSidebar
                problems={allProblems}
                selectedId={activeProblem.id}
                progressMap={progressMap}
                solvedTodayCount={solvedTodayCount}
                totalSolvedCount={totalSolvedCount}
                onSelectProblem={handleSelectProblem}
              />
            </div>

            {/* Main Study Sheet + Post-Solve Reflection */}
            <div className="flex-1 min-w-0 w-full space-y-6">
              <StudyNoteSheet
                note={activeProblem}
                progress={activeProgress}
                codeLanguage={codeLanguage}
                prevProblem={adjacent.prev}
                nextProblem={adjacent.next}
                nextUnsolved={adjacent.nextUnsolved}
                onChangeLanguage={setCodeLanguage}
                onToggleSolved={handleToggleSolved}
                onToggleStarred={handleToggleStarred}
                onSelectRelated={handleSelectRelated}
                onSelectProblemId={handleSelectProblem}
                onOpenTopicSyntax={(topic) => {
                  setSyntaxFocusTopic(topic);
                  handleNavigateView('toolkit');
                }}
              />
              <PostSolvePanel
                note={activeProblem}
                progress={activeProgress}
                codeLanguage={codeLanguage}
                onSaveOneLiner={handleSaveOneLiner}
                onToggleReviewStage={(stage) =>
                  handleToggleReviewStage(activeProblem.id, stage)
                }
                onSaveReviewResult={handleSaveReviewResult}
              />
            </div>
          </div>
        )}

        {activeView === 'patterns' && (
          <PatternRoadmapView
            problems={allProblems}
            progressMap={progressMap}
            onSelectProblem={handleSelectProblem}
          />
        )}

        {activeView === 'toolkit' && (
          <PythonToolkitView
            focusedTopic={syntaxFocusTopic}
            language={codeLanguage}
            onChangeLanguage={setCodeLanguage}
            onSelectTopic={(topic) => setSyntaxFocusTopic(topic)}
          />
        )}

        {activeView === 'review' && (
          <ReviewQueueView
            problems={allProblems}
            progressMap={progressMap}
            onOpenProblem={handleSelectProblem}
            onMarkReviewDone={handleToggleReviewStage}
            onGoToStudy={() => handleNavigateView('study')}
          />
        )}
      </main>

      <CustomProblemModal
        isOpen={customModalOpen}
        initialName={customModalInitialName}
        onClose={() => setCustomModalOpen(false)}
        onCreated={handleCustomProblemCreated}
      />
    </div>
  );
}
