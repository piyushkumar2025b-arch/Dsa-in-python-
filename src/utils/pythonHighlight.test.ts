import test from 'node:test';
import assert from 'node:assert/strict';
import { CORE_PROBLEMS } from '../data/dsaCatalog';
import { TOPIC_ORDER } from '../data/pythonToolkit';
import { TOPIC_SYNTAX_MAP, TOPIC_SYNTAX_NOTES } from '../data/topicSyntax';
import { splitTokensByLine, tokenizePython } from './pythonHighlight';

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

test('every one of the 149 catalog solutions is lossless and richly commented', () => {
  for (const problem of CORE_PROBLEMS) {
    const approaches = problem.solutions ?? [];
    assert.ok(approaches.length >= 2, `Expected >=2 approaches on ${problem.id}`);

    for (const approach of approaches) {
      const tokens = tokenizePython(approach.code);
      assert.equal(
        tokens.map((t) => t.text).join(''),
        approach.code,
        `Round-trip mismatch on ${problem.id} (${approach.title})`,
      );
      assert.ok(
        tokens.some((t) => t.type === 'keyword'),
        `Missing keyword token on ${problem.id}`,
      );

      const commentCount = tokens.filter((t) => t.type === 'comment').length;
      const lineCount = approach.code.split('\n').length;
      assert.ok(
        commentCount >= 2,
        `Expected >= 2 comments on ${problem.id} (${approach.title}), got ${commentCount}`,
      );
      if (lineCount >= 8) {
        assert.ok(
          commentCount >= 3,
          `Expected >= 3 comments on ${lineCount}-line ${problem.id} (${approach.title}), got ${commentCount}`,
        );
      }
    }
  }
});

test('all 18 DSA topics have valid, commented Python syntax notes and templates', () => {
  assert.equal(TOPIC_SYNTAX_NOTES.length, TOPIC_ORDER.length);
  for (const topic of TOPIC_ORDER) {
    const entry = TOPIC_SYNTAX_MAP[topic];
    assert.ok(entry, `Missing topic syntax entry for ${topic}`);
    assert.ok(entry.summary.trim().length > 10);
    assert.ok(entry.syntaxPoints.length >= 3, `Expected >=3 syntaxPoints for ${topic}`);
    assert.ok(entry.gotcha.trim().length > 10, `Expected non-empty gotcha for ${topic}`);

    const tokens = tokenizePython(entry.code);
    assert.equal(tokens.map((t) => t.text).join(''), entry.code);
    const commentCount = tokens.filter((t) => t.type === 'comment').length;
    assert.ok(commentCount >= 3, `Expected >=3 comments in ${topic} syntax template`);
  }
});
