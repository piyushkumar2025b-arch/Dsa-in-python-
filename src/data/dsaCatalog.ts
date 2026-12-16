import type { ProblemNote, SolutionApproach } from '../types/dsa';
import { CATALOG_PART_1 } from './catalogPart1';
import { CATALOG_PART_2 } from './catalogPart2';
import { CATALOG_PART_3 } from './catalogPart3';
import { SOLUTIONS_PART_1 } from './solutionsPart1';
import { SOLUTIONS_PART_2 } from './solutionsPart2';
import { SOLUTIONS_PART_3 } from './solutionsPart3';

const ALL_SOLUTIONS: Record<string, SolutionApproach[]> = {
  ...SOLUTIONS_PART_1,
  ...SOLUTIONS_PART_2,
  ...SOLUTIONS_PART_3,
};

export const CORE_PROBLEMS: ProblemNote[] = [
  ...CATALOG_PART_1,
  ...CATALOG_PART_2,
  ...CATALOG_PART_3,
].map((item) => {
  const approaches = ALL_SOLUTIONS[item.id] ?? [];
  return {
    ...item,
    solution: approaches[0]?.code ?? '',
    solutions: approaches,
  };
});

export const PROBLEM_BY_NAME: Record<string, ProblemNote> = Object.fromEntries(
  CORE_PROBLEMS.map((p) => [p.name.toLowerCase(), p]),
);

export const PROBLEM_BY_ID: Record<string, ProblemNote> = Object.fromEntries(
  CORE_PROBLEMS.map((p) => [p.id, p]),
);
