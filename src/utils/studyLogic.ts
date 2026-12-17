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
  starred: false,
  userOneLiner: '',
  userSolution: '',
  userSolutionLanguage: 'python',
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
  statusFilter: 'all' | 'todo' | 'solved' | 'starred',
  progressMap: Record<string, ProblemProgress>,
  difficultyFilter: 'all' | DifficultyTier = 'all',
): ProblemNote[] {
  const q = query.trim().toLowerCase();
  return problems.filter((p) => {
    const entry = progressMap[p.id];
    const isSolved = Boolean(entry?.solved);
    const isStarred = Boolean(entry?.starred);
    if (statusFilter === 'todo' && isSolved) return false;
    if (statusFilter === 'solved' && !isSolved) return false;
    if (statusFilter === 'starred' && !isStarred) return false;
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
): { dueNow: DueReviewItem[]; upcoming: DueReviewItem[]; mastered: ProblemNote[] } {
  const dueNow: DueReviewItem[] = [];
  const upcoming: DueReviewItem[] = [];
  const mastered: ProblemNote[] = [];

  for (const problem of problems) {
    const progress = progressMap[problem.id];
    if (!progress || !progress.solved || !progress.solvedAt) continue;

    const nextStage = getNextPendingReviewStage(progress);
    if (!nextStage) {
      mastered.push(problem);
      continue;
    }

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

  return { dueNow, upcoming, mastered };
}

export function formatSolvedDigest(
  problems: ProblemNote[],
  progressMap: Record<string, ProblemProgress>,
): string {
  const solved = problems.filter((p) => progressMap[p.id]?.solved);
  if (solved.length === 0) return '';

  return solved
    .map((p) => {
      const prog = progressMap[p.id];
      const parts = [
        `## ${p.name} (${p.topic} · ${p.difficulty})`,
        `Pattern: ${p.pattern} | Target: ${p.targetComplexity}`,
      ];
      if (prog?.userOneLiner?.trim()) {
        parts.push(`My Note: ${prog.userOneLiner.trim()}`);
      } else {
        parts.push(`Memory Trick: ${p.memoryTrick}`);
      }
      if (prog?.lastTip?.trim()) {
        parts.push(`Efficiency Tip: ${prog.lastTip.trim()}`);
      }
      return parts.join('\n');
    })
    .join('\n\n');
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

export interface AdjacentProblems {
  prev: ProblemNote | null;
  next: ProblemNote | null;
  nextUnsolved: ProblemNote | null;
}

export function getAdjacentProblems(
  problems: ProblemNote[],
  currentId: string,
  progressMap: Record<string, ProblemProgress> = {},
): AdjacentProblems {
  if (problems.length === 0) {
    return { prev: null, next: null, nextUnsolved: null };
  }
  const idx = problems.findIndex((p) => p.id === currentId);
  if (idx === -1) {
    const firstUnsolved = problems.find((p) => !progressMap[p.id]?.solved) ?? null;
    return { prev: null, next: problems[0] ?? null, nextUnsolved: firstUnsolved };
  }

  const prev = idx > 0 ? problems[idx - 1] : null;
  const next = idx < problems.length - 1 ? problems[idx + 1] : null;

  let nextUnsolved: ProblemNote | null = null;
  for (let offset = 1; offset < problems.length; offset += 1) {
    const candidate = problems[(idx + offset) % problems.length];
    if (!progressMap[candidate.id]?.solved) {
      nextUnsolved = candidate;
      break;
    }
  }

  return { prev, next, nextUnsolved };
}

export interface EfficiencyAnalysisResult {
  currentComplexity: string;
  feedback: string;
  efficiencyTip: string;
}

export function analyzeSolutionEfficiency(
  note: ProblemNote,
  code: string,
  language: CodeLanguage,
): EfficiencyAnalysisResult {
  const lines = code
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith('#') && !l.startsWith('//'));

  const joined = lines.join('\n');
  const loopLines = lines.filter((l) => /\b(for|while)\b/.test(l));
  const hasNestedLoops = loopLines.length >= 2 && /\n\s{2,}(for|while)\b/.test(code);
  const hasSort = /\b(sorted|\.sort\(|qsort\(|std::sort|sort\()\b/.test(joined);
  const hasMapOrSet =
    /\b(dict|set|Counter|defaultdict|unordered_map|unordered_set|hashmap|seen|dp)\b|\{\s*\}/.test(
      joined,
    );

  const optimal = getNoteSolutions(note, language).find((s) =>
    /optimal/i.test(s.title),
  ) ?? getNoteSolutions(note, language)[0];

  let currentComplexity = note.targetComplexity;
  if (hasNestedLoops && !/O\(n\s*[²2^]/.test(note.targetComplexity)) {
    currentComplexity = 'Likely Time O(n²) or higher';
  } else if (hasSort && /O\(n\)/.test(note.targetComplexity)) {
    currentComplexity = 'Likely Time O(n log n)';
  }

  let feedback = `Saved your ${getLanguageLabel(language)} solution for ${note.name}.`;
  let efficiencyTip = `Aim for ${note.targetComplexity} using ${note.pattern}: ${note.keyInsight}`;

  if (hasNestedLoops && !/O\(n\s*[²2^]/.test(note.targetComplexity)) {
    feedback = `Your ${getLanguageLabel(language)} solution looks clear and easy to follow, though nested loops usually run in quadratic time.`;
    efficiencyTip = optimal
      ? `Try "${optimal.title}" (${optimal.complexity}) — ${note.memoryTrick}`
      : `Eliminate the inner scan using ${note.pattern} to reach ${note.targetComplexity}.`;
  } else if (hasSort && /O\(n\)/.test(note.targetComplexity)) {
    feedback = `Nice clean ${getLanguageLabel(language)} logic — sorting makes this easy to reason about.`;
    efficiencyTip = `You can drop the O(n log n) sort down to ${note.targetComplexity} using ${note.pattern} (${note.memoryTrick}).`;
  } else if (hasMapOrSet) {
    feedback = `Great job applying a lookup/state structure in your ${getLanguageLabel(language)} solution!`;
    efficiencyTip = `Check if you can tighten space or skip extra passes — ${note.commonMistakes[0] ?? note.memoryTrick}`;
  } else if (lines.length <= 4) {
    feedback = `Compact ${getLanguageLabel(language)} solution saved.`;
    efficiencyTip = `Verify edge cases (empty input, duplicates, negative numbers) and compare against "${optimal?.title ?? note.pattern}" (${note.targetComplexity}).`;
  }

  return {
    currentComplexity,
    feedback,
    efficiencyTip,
  };
}

