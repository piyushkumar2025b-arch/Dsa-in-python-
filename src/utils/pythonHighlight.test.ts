import test from 'node:test';
import assert from 'node:assert/strict';
import { CORE_PROBLEMS } from '../data/dsaCatalog';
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

test('tokenizePython is 100% lossless across every Python solution in the 149-problem catalog', () => {
  for (const problem of CORE_PROBLEMS) {
    for (const approach of problem.solutions ?? []) {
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
      assert.ok(
        tokens.some((t) => t.type === 'comment'),
        `Missing comment token on ${problem.id} (${approach.title})`,
      );
    }
  }
});
