import test from 'node:test';
import assert from 'node:assert/strict';
import { CORE_PROBLEMS } from '../data/dsaCatalog';
import { TOPIC_ORDER } from '../data/pythonToolkit';
import { TOPIC_SYNTAX_MAP, TOPIC_SYNTAX_NOTES } from '../data/topicSyntax';
import { LANGUAGE_BASICS_COMPARISON } from '../data/topicSyntaxMulti';
import { splitTokensByLine, tokenizeCode, tokenizePython } from './pythonHighlight';

test('tokenizePython accurately classifies keywords, strings, comments, builtins, and defs', () => {
  const sample = [
    '@cache',
    'def twoSum(nums: list[int], target: int) -> list[int]:',
    '    seen = {}  # value -> index',
    '    tag = f"{len(nums)}#ok"',
    '    return [0, True]',
  ].join('\n');

  const tokens = tokenizePython(sample);
  assert.equal(tokens.map((t) => t.text).join(''), sample);

  assert.ok(tokens.some((t) => t.type === 'decorator' && t.text === '@cache'));
  assert.ok(tokens.some((t) => t.type === 'keyword' && t.text === 'def'));
  assert.ok(tokens.some((t) => t.type === 'defname' && t.text === 'twoSum'));
  assert.ok(tokens.some((t) => t.type === 'builtin' && t.text === 'list'));
  assert.ok(tokens.some((t) => t.type === 'builtin' && t.text === 'int'));
  assert.ok(tokens.some((t) => t.type === 'comment' && t.text === '# value -> index'));
  // "#" inside an f-string must stay a string token, not become a comment
  assert.ok(tokens.some((t) => t.type === 'string' && t.text === 'f"{len(nums)}#ok"'));
  assert.ok(tokens.some((t) => t.type === 'constant' && t.text === 'True'));

  const lines = splitTokensByLine(tokens);
  assert.equal(lines.length, 5);
});

test('tokenizeCode classifies C and C++ preprocessor, comments, types, STL, and strings losslessly', () => {
  const cppSample = [
    '#include <vector>',
    'class Solution {',
    'public:',
    '    vector<int> twoSum(vector<int>& nums, int target) {',
    '        unordered_map<int, int> seen; // value -> index',
    '        /* keep "//" inside string intact */',
    '        string msg = "//not-a-comment";',
    '        return {};',
    '    }',
    '};',
  ].join('\n');

  const tokens = tokenizeCode(cppSample, 'cpp');
  assert.equal(tokens.map((t) => t.text).join(''), cppSample);
  assert.ok(tokens.some((t) => t.type === 'decorator' && t.text.startsWith('#include')));
  assert.ok(tokens.some((t) => t.type === 'keyword' && t.text === 'class'));
  assert.ok(tokens.some((t) => t.type === 'builtin' && t.text === 'unordered_map'));
  assert.ok(tokens.some((t) => t.type === 'comment' && t.text === '// value -> index'));
  assert.ok(tokens.some((t) => t.type === 'comment' && t.text.startsWith('/*')));
  assert.ok(tokens.some((t) => t.type === 'string' && t.text === '"//not-a-comment"'));
});

test('every one of the 149 catalog problems has 3 Python, 2 C, and 2 C++ commented solutions', () => {
  for (const problem of CORE_PROBLEMS) {
    const pyApproaches = problem.solutions ?? [];
    const cApproaches = problem.cSolutions ?? [];
    const cppApproaches = problem.cppSolutions ?? [];

    assert.ok(pyApproaches.length >= 3, `Expected >=3 Python approaches on ${problem.id}, got ${pyApproaches.length}`);
    assert.ok(cApproaches.length >= 2, `Expected >=2 C approaches on ${problem.id}, got ${cApproaches.length}`);
    assert.ok(cppApproaches.length >= 2, `Expected >=2 C++ approaches on ${problem.id}, got ${cppApproaches.length}`);

    const checks = [
      { lang: 'python' as const, list: pyApproaches },
      { lang: 'c' as const, list: cApproaches },
      { lang: 'cpp' as const, list: cppApproaches },
    ];

    for (const { lang, list } of checks) {
      for (const approach of list) {
        const tokens = tokenizeCode(approach.code, lang);
        assert.equal(
          tokens.map((t) => t.text).join(''),
          approach.code,
          `Round-trip mismatch on ${problem.id} [${lang}] (${approach.title})`,
        );
        assert.ok(
          tokens.some((t) => t.type === 'keyword'),
          `Missing keyword token on ${problem.id} [${lang}] (${approach.title})`,
        );

        const lineCount = approach.code.split('\n').length;
        const commentCount = tokens.filter((t) => t.type === 'comment').length;
        const minExpected = lineCount >= 8 ? 3 : 2;
        assert.ok(
          commentCount >= minExpected,
          `Expected >= ${minExpected} comments on ${problem.id} [${lang}] (${approach.title}), got ${commentCount}`,
        );
      }
    }
  }
});

test('all 18 DSA topics have Python, C, and C++ syntax notes and templates', () => {
  assert.equal(TOPIC_SYNTAX_NOTES.length, TOPIC_ORDER.length);
  assert.ok(LANGUAGE_BASICS_COMPARISON.length >= 6);

  for (const topic of TOPIC_ORDER) {
    const entry = TOPIC_SYNTAX_MAP[topic];
    assert.ok(entry, `Missing topic syntax entry for ${topic}`);

    const variants = [
      { lang: 'python' as const, detail: entry },
      { lang: 'c' as const, detail: entry.c },
      { lang: 'cpp' as const, detail: entry.cpp },
    ];

    for (const { lang, detail } of variants) {
      assert.ok(detail, `Missing ${lang} syntax detail for ${topic}`);
      assert.ok(detail.summary.trim().length > 10, `Empty summary for ${topic} [${lang}]`);
      assert.ok(detail.syntaxPoints.length >= 3, `Expected >=3 syntaxPoints for ${topic} [${lang}]`);
      assert.ok(detail.gotcha.trim().length > 10, `Expected non-empty gotcha for ${topic} [${lang}]`);

      const tokens = tokenizeCode(detail.code, lang);
      assert.equal(tokens.map((t) => t.text).join(''), detail.code);
      const commentCount = tokens.filter((t) => t.type === 'comment').length;
      assert.ok(commentCount >= 3, `Expected >=3 comments in ${topic} [${lang}] syntax template`);
    }
  }
});
