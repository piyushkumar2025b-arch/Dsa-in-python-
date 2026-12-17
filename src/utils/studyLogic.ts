import type {
  CodeLanguage,
  DifficultyTier,
  ProblemNote,
  ProblemProgress,
  SolutionApproach,
} from '../types/dsa';

export const DEFAULT_PROGRESS: ProblemProgress = {
  solved: false,
  solvedAt: null,
  userOneLiner: '',
  userSolution: '',
  lastTip: null,
  lastReviewCurrentComplexity: null,
  reviews: {
    day1: false,
    day3: false,
    day7: false,
  },
};

export function createEmptyProgress(): ProblemProgress {
  return {
    ...DEFAULT_PROGRESS,
    reviews: { ...DEFAULT_PROGRESS.reviews },
  };
}

export function formatTimerSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function filterProblems(
  problems: ProblemNote[],
  query: string,
  statusFilter: 'all' | 'todo' | 'solved',
  progressMap: Record<string, ProblemProgress>,
  difficultyFilter: 'all' | DifficultyTier = 'all',
): ProblemNote[] {
  const q = query.trim().toLowerCase();
  return problems.filter((p) => {
    const isSolved = Boolean(progressMap[p.id]?.solved);
    if (statusFilter === 'todo' && isSolved) return false;
    if (statusFilter === 'solved' && !isSolved) return false;
    if (difficultyFilter !== 'all' && p.difficulty !== difficultyFilter) return false;

    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.topic.toLowerCase().includes(q) ||
      p.pattern.toLowerCase().includes(q) ||
      p.pythonTools.some((t) => t.toLowerCase().includes(q))
    );
  });
}

export function isSameLocalDate(isoA: string, dateB: Date): boolean {
  const d = new Date(isoA);
  if (Number.isNaN(d.getTime())) return false;
  return (
    d.getFullYear() === dateB.getFullYear() &&
    d.getMonth() === dateB.getMonth() &&
    d.getDate() === dateB.getDate()
  );
}

export function countSolvedToday(
  progressMap: Record<string, ProblemProgress>,
  now: Date = new Date(),
): number {
  let count = 0;
  for (const entry of Object.values(progressMap)) {
    if (entry.solved && entry.solvedAt && isSameLocalDate(entry.solvedAt, now)) {
      count += 1;
    }
  }
  return count;
}

export type ReviewStage = 'day1' | 'day3' | 'day7';

export interface DueReviewItem {
  problem: ProblemNote;
  progress: ProblemProgress;
  stage: ReviewStage;
  stageLabel: string;
  daysSinceSolved: number;
}

export function getNextPendingReviewStage(
  progress: ProblemProgress,
): { stage: ReviewStage; thresholdDays: number; label: string } | null {
  if (!progress.solved || !progress.solvedAt) return null;
  if (!progress.reviews.day1) {
    return { stage: 'day1', thresholdDays: 1, label: 'Day 1 Re-solve' };
  }
  if (!progress.reviews.day3) {
    return { stage: 'day3', thresholdDays: 3, label: 'Day 3 Re-solve' };
  }
  if (!progress.reviews.day7) {
    return { stage: 'day7', thresholdDays: 7, label: 'Day 7 Re-solve' };
  }
  return null;
}

export function getDaysSince(isoDate: string, now: Date = new Date()): number {
  const solvedDate = new Date(isoDate);
  if (Number.isNaN(solvedDate.getTime())) return 0;
  const startOfSolved = new Date(
    solvedDate.getFullYear(),
    solvedDate.getMonth(),
    solvedDate.getDate(),
  ).getTime();
  const startOfNow = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.max(0, Math.floor((startOfNow - startOfSolved) / (1000 * 60 * 60 * 24)));
}

export function getDueReviews(
  problems: ProblemNote[],
  progressMap: Record<string, ProblemProgress>,
  now: Date = new Date(),
): { dueNow: DueReviewItem[]; upcoming: DueReviewItem[] } {
  const dueNow: DueReviewItem[] = [];
  const upcoming: DueReviewItem[] = [];

  for (const problem of problems) {
    const progress = progressMap[problem.id];
    if (!progress || !progress.solved || !progress.solvedAt) continue;

    const nextStage = getNextPendingReviewStage(progress);
    if (!nextStage) continue;

    const daysSinceSolved = getDaysSince(progress.solvedAt, now);
    const item: DueReviewItem = {
      problem,
      progress,
      stage: nextStage.stage,
      stageLabel: nextStage.label,
      daysSinceSolved,
    };

    if (daysSinceSolved >= nextStage.thresholdDays) {
      dueNow.push(item);
    } else {
      upcoming.push(item);
    }
  }

  return { dueNow, upcoming };
}

export function slugifyProblemName(name: string): string {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || `custom-problem-${Date.now()}`;
}

export function getNoteSolutions(
  note: ProblemNote,
  language: CodeLanguage = 'python',
): SolutionApproach[] {
  if (language === 'c') {
    return note.cSolutions ?? [];
  }
  if (language === 'cpp') {
    return note.cppSolutions ?? [];
  }
  if (note.solutions && note.solutions.length > 0) {
    return note.solutions;
  }
  if (note.solution && note.solution.trim()) {
    return [
      {
        title: 'Simplest Python 3 Solution',
        complexity: note.targetComplexity,
        code: note.solution,
      },
    ];
  }
  return [];
}

export function getLanguageLabel(language: CodeLanguage): string {
  if (language === 'c') return 'C (C99)';
  if (language === 'cpp') return 'C++17';
  return 'Python 3';
}

const EASIEST_TITLE_RE = /\b(easiest|simplest|simple|brute|intuitive|direct|plain)\b/i;

export function sortSolutionsByPreference(
  approaches: SolutionApproach[],
  easiestFirst: boolean,
): SolutionApproach[] {
  if (!easiestFirst || approaches.length <= 1) {
    return approaches;
  }
  const easy: SolutionApproach[] = [];
  const rest: SolutionApproach[] = [];
  for (const item of approaches) {
    if (EASIEST_TITLE_RE.test(item.title)) {
      easy.push(item);
    } else {
      rest.push(item);
    }
  }
  return [...easy, ...rest];
}

export function formatStudyNoteAsText(
  note: ProblemNote,
  language: CodeLanguage = 'python',
): string {
  const lines = [
    `PROBLEM: ${note.name}`,
    `TOPIC: ${note.topic}`,
    `PATTERN: ${note.pattern}`,
  ];
  if (note.simpleDescription) {
    lines.push(`SIMPLE DESCRIPTION: ${note.simpleDescription}`);
  }
  lines.push(`KEY INSIGHT: ${note.keyInsight}`);
  if (note.easySteps && note.easySteps.length > 0) {
    lines.push(`STEPS TO SOLVE:`);
    note.easySteps.forEach((step, idx) => {
      lines.push(`  ${idx + 1}. ${step}`);
    });
  }
  lines.push(
    `HINT LEVELS:`,
    `  Hint 1 (gentle): ${note.hints[0]}`,
    `  Hint 2 (stronger): ${note.hints[1]}`,
    `  Hint 3 (almost there): ${note.hints[2]}`,
    `PYTHON TOOLS: ${note.pythonTools.join(', ')}`,
    `TARGET COMPLEXITY: ${note.targetComplexity}`,
    `COMMON MISTAKES: ${note.commonMistakes.join(' | ')}`,
    `RELATED PROBLEMS: ${note.relatedProblems.join(', ')}`,
    `ONE-LINE MEMORY TRICK: ${note.memoryTrick}`,
  );
  const approaches = getNoteSolutions(note, language);
  if (approaches.length > 0) {
    lines.push(`${getLanguageLabel(language).toUpperCase()} SOLUTIONS:`);
    for (const s of approaches) {
      lines.push(`\n# ${s.title} (${s.complexity})\n${s.code}`);
    }
  }
  return lines.join('\n');
}
