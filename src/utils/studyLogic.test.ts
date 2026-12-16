import test from 'node:test';
import assert from 'node:assert/strict';
import { CORE_PROBLEMS } from '../data/dsaCatalog';
import { TOPIC_ORDER, PATTERN_GUIDES } from '../data/pythonToolkit';
import {
  countSolvedToday,
  createEmptyProgress,
  filterProblems,
  formatStudyNoteAsText,
  formatTimerSeconds,
  getDueReviews,
  slugifyProblemName,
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
    assert.ok(p.solution && p.solution.trim().length > 15, `${p.name} should have a Python solution`);
    assert.ok(p.solution.includes('#'), `${p.name} solution should include inline # comments`);
    assert.ok(
      Array.isArray(p.solutions) && p.solutions.length >= 2,
      `${p.name} should have at least 2 Python solution approaches`,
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

test('filterProblems filters by query and solved status', () => {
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

test('formatStudyNoteAsText outputs exact user note structure and slugifyProblemName cleans strings', () => {
  const twoSum = CORE_PROBLEMS.find((p) => p.id === 'two-sum')!;
  const txt = formatStudyNoteAsText(twoSum);
  assert.ok(txt.includes('PROBLEM: Two Sum'));
  assert.ok(txt.includes('Hint 1 (gentle):'));
  assert.ok(txt.includes('ONE-LINE MEMORY TRICK:'));
  assert.equal(slugifyProblemName('Longest Common Subsequence!'), 'longest-common-subsequence');
});
