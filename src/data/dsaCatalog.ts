import type { ProblemNote, SolutionApproach } from '../types/dsa';
import { CATALOG_PART_1 } from './catalogPart1';
import { CATALOG_PART_2 } from './catalogPart2';
import { CATALOG_PART_3 } from './catalogPart3';
import { SOLUTIONS_PART_1 } from './solutionsPart1';
import { SOLUTIONS_PART_2 } from './solutionsPart2';
import { SOLUTIONS_PART_3 } from './solutionsPart3';
import { SOLUTIONS_PYTHON_EXTRA_1 } from './solutionsPythonExtra1';
import { SOLUTIONS_PYTHON_EXTRA_2 } from './solutionsPythonExtra2';
import { SOLUTIONS_PYTHON_EXTRA_3 } from './solutionsPythonExtra3';
import { SOLUTIONS_C_PART_1 } from './solutionsCPart1';
import { SOLUTIONS_C_PART_2 } from './solutionsCPart2';
import { SOLUTIONS_C_PART_3 } from './solutionsCPart3';
import { SOLUTIONS_CPP_PART_1 } from './solutionsCppPart1';
import { SOLUTIONS_CPP_PART_2 } from './solutionsCppPart2';
import { SOLUTIONS_CPP_PART_3 } from './solutionsCppPart3';
import { PROBLEM_GUIDES_PART_1, type ProblemGuide } from './problemGuidesPart1';
import { PROBLEM_GUIDES_PART_2 } from './problemGuidesPart2';
import { PROBLEM_GUIDES_PART_3 } from './problemGuidesPart3';

const ALL_PY_SOLUTIONS: Record<string, SolutionApproach[]> = {
  ...SOLUTIONS_PART_1,
  ...SOLUTIONS_PART_2,
  ...SOLUTIONS_PART_3,
};

const ALL_PY_EXTRA: Record<string, SolutionApproach[]> = {
  ...SOLUTIONS_PYTHON_EXTRA_1,
  ...SOLUTIONS_PYTHON_EXTRA_2,
  ...SOLUTIONS_PYTHON_EXTRA_3,
};

const ALL_C_SOLUTIONS: Record<string, SolutionApproach[]> = {
  ...SOLUTIONS_C_PART_1,
  ...SOLUTIONS_C_PART_2,
  ...SOLUTIONS_C_PART_3,
};

const ALL_CPP_SOLUTIONS: Record<string, SolutionApproach[]> = {
  ...SOLUTIONS_CPP_PART_1,
  ...SOLUTIONS_CPP_PART_2,
  ...SOLUTIONS_CPP_PART_3,
};

const ALL_PROBLEM_GUIDES: Record<string, ProblemGuide> = {
  ...PROBLEM_GUIDES_PART_1,
  ...PROBLEM_GUIDES_PART_2,
  ...PROBLEM_GUIDES_PART_3,
};

export const CORE_PROBLEMS: ProblemNote[] = [
  ...CATALOG_PART_1,
  ...CATALOG_PART_2,
  ...CATALOG_PART_3,
].map((item) => {
  const basePy = ALL_PY_SOLUTIONS[item.id] ?? [];
  const extraPy = ALL_PY_EXTRA[item.id] ?? [];
  const mergedPy = [...basePy, ...extraPy];
  const cApproaches = ALL_C_SOLUTIONS[item.id] ?? [];
  const cppApproaches = ALL_CPP_SOLUTIONS[item.id] ?? [];
  const guide = ALL_PROBLEM_GUIDES[item.id];

  return {
    ...item,
    simpleDescription: guide?.simpleDescription ?? item.keyInsight,
    easySteps: guide?.easySteps ?? [...item.hints],
    solution: mergedPy[0]?.code ?? '',
    solutions: mergedPy,
    cSolutions: cApproaches,
    cppSolutions: cppApproaches,
  };
});

export const PROBLEM_BY_NAME: Record<string, ProblemNote> = Object.fromEntries(
  CORE_PROBLEMS.map((p) => [p.name.toLowerCase(), p]),
);

export const PROBLEM_BY_ID: Record<string, ProblemNote> = Object.fromEntries(
  CORE_PROBLEMS.map((p) => [p.id, p]),
);
