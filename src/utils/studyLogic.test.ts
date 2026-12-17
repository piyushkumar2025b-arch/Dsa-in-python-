import test from 'node:test';
import assert from 'node:assert/strict';
import { CORE_PROBLEMS } from '../data/dsaCatalog';
import { TOPIC_ORDER, PATTERN_GUIDES } from '../data/pythonToolkit';
import {
  analyzeSolutionEfficiency,
  countSolvedToday,
  createEmptyProgress,
  filterProblems,
  formatSolvedDigest,
  formatStudyNoteAsText,
  formatTimerSeconds,
  getAdjacentProblems,
  getDueReviews,
  getNoteSolutions,
  slugifyProblemName,
  sortSolutionsByPreference,
} from './studyLogic';

test('catalog contains all 149 problems across 18 topics with valid patterns', () => {
  assert.equal(CORE_PROBLEMS.length, 149);

  const uniqueIds = new Set(CORE_PROBLEMS.map((p) => p.id));
  assert.equal(uniqueIds.size, 149);

  const validPatternIds = new Set(PATTERN_GUIDES.map((g) => g.id));
  const topicCounts: Record<string, number> = {};

  for (const p of CORE_PROBLEMS) {
    assert.ok(validPatternIds.has(p.patternId), `Invalid patternId ${p.patternId} on ${p.name}`);
    assert.equal(p.hints.length, 3, `${p.name} should have 3 hints`);
    assert.ok(p.commonMistakes.length >= 2, `${p.name} should have >=2 mistakes`);
    assert.ok(p.relatedProblems.length >= 2, `${p.name} should have >=2 related problems`);
    assert.ok(
      p.simpleDescription && p.simpleDescription.trim().length >= 30,
      `${p.name} should have a detailed simpleDescription`,
    );
    assert.ok(
      Array.isArray(p.easySteps) && p.easySteps.length >= 3,
      `${p.name} should have at least 3 easySteps`,
    );
    assert.ok(p.solution && p.solution.trim().length > 15, `${p.name} should have a Python solution`);
    assert.ok(p.solution.includes('#'), `${p.name} solution should include inline # comments`);
    assert.ok(
      Array.isArray(p.solutions) && p.solutions.length >= 3,
      `${p.name} should have at least 3 Python solution approaches`,
    );
    assert.ok(
      Array.isArray(p.cSolutions) && p.cSolutions.length >= 2,
      `${p.name} should have at least 2 C solution approaches`,
    );
    assert.ok(
      Array.isArray(p.cppSolutions) && p.cppSolutions.length >= 2,
      `${p.name} should have at least 2 C++ solution approaches`,
    );
    for (const approach of p.solutions) {
      assert.ok(approach.title.trim().length > 2, `${p.name} approach missing title`);
      assert.ok(approach.complexity.trim().length > 2, `${p.name} approach missing complexity`);
      assert.ok(
        /\b(def|class)\s+/.test(approach.code),
        `${p.name} (${approach.title}) should contain real Python def/class code`,
      );
      assert.ok(
        approach.code.includes('#'),
        `${p.name} (${approach.title}) should contain # comments`,
      );
    }
    topicCounts[p.topic] = (topicCounts[p.topic] ?? 0) + 1;
  }

  for (const topic of TOPIC_ORDER) {
    assert.ok((topicCounts[topic] ?? 0) > 0, `Missing problems for topic ${topic}`);
  }
});

test('formatTimerSeconds formats MM:SS accurately', () => {
  assert.equal(formatTimerSeconds(25 * 60), '25:00');
  assert.equal(formatTimerSeconds(65), '01:05');
  assert.equal(formatTimerSeconds(-5), '00:00');
});

test('filterProblems filters by query, solved status, and difficulty', () => {
  const twoSum = CORE_PROBLEMS.find((p) => p.id === 'two-sum')!;
  const progress = {
    [twoSum.id]: {
      ...createEmptyProgress(),
      solved: true,
      solvedAt: '2026-12-15T10:00:00.000Z',
    },
  };

  const allMatching = filterProblems(CORE_PROBLEMS, 'Two Sum', 'all', progress);
  assert.ok(allMatching.some((p) => p.id === 'two-sum'));
  assert.ok(allMatching.some((p) => p.id === 'two-sum-ii'));

  const todoOnly = filterProblems(CORE_PROBLEMS, 'Two Sum', 'todo', progress);
  assert.equal(todoOnly.some((p) => p.id === 'two-sum'), false);
  assert.equal(todoOnly.some((p) => p.id === 'two-sum-ii'), true);

  const solvedOnly = filterProblems(CORE_PROBLEMS, '', 'solved', progress);
  assert.equal(solvedOnly.length, 1);
  assert.equal(solvedOnly[0].id, 'two-sum');

  const easyOnly = filterProblems(CORE_PROBLEMS, '', 'all', progress, 'Easy');
  assert.ok(easyOnly.length > 0 && easyOnly.every((p) => p.difficulty === 'Easy'));
  const hardOnly = filterProblems(CORE_PROBLEMS, '', 'all', progress, 'Hard');
  assert.ok(hardOnly.length > 0 && hardOnly.every((p) => p.difficulty === 'Hard'));
});

test('countSolvedToday counts only problems solved on the current calendar day', () => {
  const now = new Date('2026-12-15T15:00:00');
  const progress = {
    'two-sum': {
      ...createEmptyProgress(),
      solved: true,
      solvedAt: '2026-12-15T09:30:00',
    },
    'valid-anagram': {
      ...createEmptyProgress(),
      solved: true,
      solvedAt: '2026-12-14T22:00:00',
    },
  };

  assert.equal(countSolvedToday(progress, now), 1);
});

test('getDueReviews separates due-now vs upcoming 1d/3d/7d spaced repetition items', () => {
  const now = new Date('2026-12-15T12:00:00');
  const progress = {
    'two-sum': {
      ...createEmptyProgress(),
      solved: true,
      solvedAt: '2026-12-14T08:00:00', // 1 day ago -> Day 1 due!
      reviews: { day1: false, day3: false, day7: false },
    },
    'contains-duplicate': {
      ...createEmptyProgress(),
      solved: true,
      solvedAt: '2026-12-15T08:00:00', // today -> upcoming Day 1
      reviews: { day1: false, day3: false, day7: false },
    },
    'valid-anagram': {
      ...createEmptyProgress(),
      solved: true,
      solvedAt: '2026-12-12T08:00:00', // 3 days ago, day1 done -> Day 3 due!
      reviews: { day1: true, day3: false, day7: false },
    },
  };

  const { dueNow, upcoming } = getDueReviews(CORE_PROBLEMS, progress, now);
  assert.equal(dueNow.length, 2);
  assert.equal(upcoming.length, 1);
  assert.equal(dueNow.find((d) => d.problem.id === 'two-sum')?.stage, 'day1');
  assert.equal(dueNow.find((d) => d.problem.id === 'valid-anagram')?.stage, 'day3');
  assert.equal(upcoming[0].problem.id, 'contains-duplicate');
});

test('getNoteSolutions, sortSolutionsByPreference, and formatStudyNoteAsText handle Python, C, and C++', () => {
  const twoSum = CORE_PROBLEMS.find((p) => p.id === 'two-sum')!;
  assert.ok(getNoteSolutions(twoSum, 'python').length >= 3);
  assert.ok(getNoteSolutions(twoSum, 'c').length >= 2);
  assert.ok(getNoteSolutions(twoSum, 'cpp').length >= 2);

  const sortedPy = sortSolutionsByPreference(getNoteSolutions(twoSum, 'python'), true);
  assert.ok(/easiest|simple|brute|plain/i.test(sortedPy[0].title));

  const txtC = formatStudyNoteAsText(twoSum, 'c');
  assert.ok(txtC.includes('PROBLEM: Two Sum'));
  assert.ok(txtC.includes('SIMPLE DESCRIPTION:'));
  assert.ok(txtC.includes('STEPS TO SOLVE:'));
  assert.ok(txtC.includes('C (C99) SOLUTIONS:'));
  assert.ok(txtC.includes('ONE-LINE MEMORY TRICK:'));
  assert.equal(slugifyProblemName('Longest Common Subsequence!'), 'longest-common-subsequence');
});

test('getAdjacentProblems returns prev, next, and nextUnsolved skipping solved items', () => {
  const first = CORE_PROBLEMS[0];
  const second = CORE_PROBLEMS[1];
  const third = CORE_PROBLEMS[2];

  const progress = {
    [second.id]: {
      ...createEmptyProgress(),
      solved: true,
      solvedAt: '2026-12-16T10:00:00.000Z',
    },
  };

  const adj = getAdjacentProblems(CORE_PROBLEMS, first.id, progress);
  assert.equal(adj.prev, null);
  assert.equal(adj.next?.id, second.id);
  assert.equal(adj.nextUnsolved?.id, third.id);

  const adjMid = getAdjacentProblems(CORE_PROBLEMS, second.id, progress);
  assert.equal(adjMid.prev?.id, first.id);
  assert.equal(adjMid.next?.id, third.id);
});

test('analyzeSolutionEfficiency detects nested loops and suggests optimal target pattern', () => {
  const twoSum = CORE_PROBLEMS.find((p) => p.id === 'two-sum')!;
  const brutePy = `def twoSum(nums, target):\n  for i in range(len(nums)):\n    for j in range(i + 1, len(nums)):\n      if nums[i] + nums[j] == target:\n        return [i, j]`;
  const result = analyzeSolutionEfficiency(twoSum, brutePy, 'python');
  assert.match(result.currentComplexity, /O\(n²\)/);
  assert.match(result.efficiencyTip, /Hash Map|O\(n\)/i);
});

test('starred filter, mastered queue, and formatSolvedDigest work cleanly', () => {
  const twoSum = CORE_PROBLEMS.find((p) => p.id === 'two-sum')!;
  const progress = {
    [twoSum.id]: {
      ...createEmptyProgress(),
      solved: true,
      starred: true,
      solvedAt: '2026-12-01T10:00:00.000Z',
      userOneLiner: 'Complement hash map in O(n)',
      lastTip: 'Single pass avoids duplicate index checks.',
      reviews: { day1: true, day3: true, day7: true },
    },
  };

  const starredOnly = filterProblems(CORE_PROBLEMS, '', 'starred', progress);
  assert.equal(starredOnly.length, 1);
  assert.equal(starredOnly[0].id, 'two-sum');

  const { dueNow, upcoming, mastered } = getDueReviews(CORE_PROBLEMS, progress);
  assert.equal(dueNow.length, 0);
  assert.equal(upcoming.length, 0);
  assert.equal(mastered.length, 1);
  assert.equal(mastered[0].id, 'two-sum');

  const digest = formatSolvedDigest(CORE_PROBLEMS, progress);
  assert.ok(digest.includes('## Two Sum'));
  assert.ok(digest.includes('My Note: Complement hash map in O(n)'));
  assert.ok(digest.includes('Efficiency Tip: Single pass avoids duplicate index checks.'));
});

