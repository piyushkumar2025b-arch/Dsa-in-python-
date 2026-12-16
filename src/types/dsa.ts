export type TopicName =
  | 'Arrays & Hashing'
  | 'Two Pointers'
  | 'Sliding Window'
  | 'Stack'
  | 'Binary Search'
  | 'Linked List'
  | 'Trees'
  | 'Tries'
  | 'Heap / Priority Queue'
  | 'Backtracking'
  | 'Graphs'
  | 'Advanced Graphs'
  | '1-D Dynamic Programming'
  | '2-D Dynamic Programming'
  | 'Greedy'
  | 'Intervals'
  | 'Math & Geometry'
  | 'Bit Manipulation';

export type DifficultyTier = 'Easy' | 'Medium' | 'Hard';

export interface SolutionApproach {
  title: string;
  complexity: string;
  code: string;
}

export interface ProblemNote {
  id: string;
  name: string;
  topic: TopicName | string;
  patternId: string;
  pattern: string;
  difficulty: DifficultyTier;
  keyInsight: string;
  hints: [string, string, string];
  pythonTools: string[];
  targetComplexity: string;
  commonMistakes: string[];
  relatedProblems: string[];
  memoryTrick: string;
  solution: string;
  solutions?: SolutionApproach[];
  isCustom?: boolean;
}

export type RawProblemNote = Omit<ProblemNote, 'solution' | 'solutions'>;

export interface ProblemProgress {
  solved: boolean;
  solvedAt: string | null; // ISO date string
  userOneLiner: string;
  userSolution: string;
  lastTip: string | null;
  lastReviewCurrentComplexity: string | null;
  reviews: {
    day1: boolean;
    day3: boolean;
    day7: boolean;
  };
}

export interface PatternGuide {
  id: string;
  order: number;
  name: string;
  summary: string;
  whenToUse: string;
  coreTools: string[];
}

export interface PythonToolEntry {
  name: string;
  importPath: string;
  purpose: string;
  snippet: string;
}

export interface TopicSyntaxNote {
  topic: TopicName;
  summary: string;
  syntaxPoints: string[];
  gotcha: string;
  code: string;
}

export type AppView = 'study' | 'patterns' | 'toolkit' | 'review';
