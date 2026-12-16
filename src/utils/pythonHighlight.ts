export type PythonTokenType =
  | 'keyword'
  | 'builtin'
  | 'constant'
  | 'defname'
  | 'call'
  | 'decorator'
  | 'string'
  | 'comment'
  | 'number'
  | 'operator'
  | 'plain';

export interface PythonToken {
  type: PythonTokenType;
  text: string;
}

const KEYWORDS = new Set([
  'def',
  'class',
  'return',
  'if',
  'elif',
  'else',
  'for',
  'while',
  'in',
  'not',
  'and',
  'or',
  'is',
  'import',
  'from',
  'as',
  'break',
  'continue',
  'pass',
  'try',
  'except',
  'finally',
  'raise',
  'with',
  'yield',
  'lambda',
  'nonlocal',
  'global',
  'del',
  'assert',
  'async',
  'await',
]);

const CONSTANTS = new Set(['True', 'False', 'None', 'self', 'cls']);

const BUILTINS = new Set([
  'len',
  'range',
  'enumerate',
  'zip',
  'sorted',
  'reversed',
  'min',
  'max',
  'sum',
  'abs',
  'any',
  'all',
  'set',
  'dict',
  'list',
  'tuple',
  'int',
  'str',
  'float',
  'bool',
  'ord',
  'chr',
  'divmod',
  'bin',
  'next',
  'iter',
  'print',
  'map',
  'filter',
  'Counter',
  'defaultdict',
  'deque',
  'OrderedDict',
  'heapq',
  'bisect',
  'math',
  'itertools',
  'functools',
  'cache',
]);

const STRING_PREFIXES = new Set(['f', 'r', 'b', 'u', 'F', 'R', 'B', 'U']);

function isIdentStart(ch: string): boolean {
  return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch === '_';
}

function isIdentPart(ch: string): boolean {
  return isIdentStart(ch) || (ch >= '0' && ch <= '9');
}

function isDigit(ch: string): boolean {
  return ch >= '0' && ch <= '9';
}

function pushToken(tokens: PythonToken[], type: PythonTokenType, text: string): void {
  if (!text) return;
  const prev = tokens[tokens.length - 1];
  if (prev && prev.type === type) {
    prev.text += text;
  } else {
    tokens.push({ type, text });
  }
}

export function tokenizePython(code: string): PythonToken[] {
  const tokens: PythonToken[] = [];
  const n = code.length;
  let i = 0;
  let expectDefName = false;

  while (i < n) {
    const ch = code[i];

    // Whitespace (kept as plain to preserve indentation/newlines losslessly)
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
      let j = i + 1;
      while (j < n && (code[j] === ' ' || code[j] === '\t' || code[j] === '\n' || code[j] === '\r')) {
        j++;
      }
      pushToken(tokens, 'plain', code.slice(i, j));
      i = j;
      continue;
    }

    // Comment (# to end of line)
    if (ch === '#') {
      let j = i + 1;
      while (j < n && code[j] !== '\n') {
        j++;
      }
      pushToken(tokens, 'comment', code.slice(i, j));
      expectDefName = false;
      i = j;
      continue;
    }

    // Decorator (@name)
    if (ch === '@') {
      let j = i + 1;
      while (j < n && (isIdentPart(code[j]) || code[j] === '.')) {
        j++;
      }
      pushToken(tokens, 'decorator', code.slice(i, j));
      expectDefName = false;
      i = j;
      continue;
    }

    // String literal (including f-strings, r-strings, triple quotes)
    const hasOnePrefix =
      STRING_PREFIXES.has(ch) && i + 1 < n && (code[i + 1] === '"' || code[i + 1] === "'");
    const hasTwoPrefix =
      STRING_PREFIXES.has(ch) &&
      i + 2 < n &&
      STRING_PREFIXES.has(code[i + 1]) &&
      (code[i + 2] === '"' || code[i + 2] === "'");

    if (ch === '"' || ch === "'" || hasOnePrefix || hasTwoPrefix) {
      const quoteStart = hasTwoPrefix ? i + 2 : hasOnePrefix ? i + 1 : i;
      const quote = code[quoteStart];
      const isTriple =
        quoteStart + 2 < n && code[quoteStart + 1] === quote && code[quoteStart + 2] === quote;
      let j = quoteStart + (isTriple ? 3 : 1);

      while (j < n) {
        if (code[j] === '\\' && j + 1 < n) {
          j += 2;
          continue;
        }
        if (isTriple) {
          if (j + 2 < n && code[j] === quote && code[j + 1] === quote && code[j + 2] === quote) {
            j += 3;
            break;
          }
          j++;
        } else {
          if (code[j] === quote || code[j] === '\n') {
            if (code[j] === quote) j++;
            break;
          }
          j++;
        }
      }
      pushToken(tokens, 'string', code.slice(i, j));
      expectDefName = false;
      i = j;
      continue;
    }

    // Number literal (decimal, float, hex 0x, binary 0b)
    if (isDigit(ch)) {
      let j = i + 1;
      while (
        j < n &&
        (isDigit(code[j]) ||
          code[j] === '.' ||
          code[j] === '_' ||
          code[j] === 'x' ||
          code[j] === 'X' ||
          code[j] === 'b' ||
          code[j] === 'B' ||
          (code[j] >= 'a' && code[j] <= 'f') ||
          (code[j] >= 'A' && code[j] <= 'F'))
      ) {
        j++;
      }
      pushToken(tokens, 'number', code.slice(i, j));
      expectDefName = false;
      i = j;
      continue;
    }

    // Identifier, keyword, builtin, constant, def/class name, or function call
    if (isIdentStart(ch)) {
      let j = i + 1;
      while (j < n && isIdentPart(code[j])) {
        j++;
      }
      const word = code.slice(i, j);
      let type: PythonTokenType = 'plain';

      if (expectDefName) {
        type = 'defname';
        expectDefName = false;
      } else if (KEYWORDS.has(word)) {
        type = 'keyword';
        if (word === 'def' || word === 'class') {
          expectDefName = true;
        }
      } else if (CONSTANTS.has(word)) {
        type = 'constant';
      } else if (BUILTINS.has(word)) {
        type = 'builtin';
      } else if (j < n && code[j] === '(') {
        type = 'call';
      }

      pushToken(tokens, type, word);
      i = j;
      continue;
    }

    // Multi-char and single-char operators / punctuation
    const twoChar = i + 1 < n ? code.slice(i, i + 2) : '';
    if (
      twoChar === '->' ||
      twoChar === ':=' ||
      twoChar === '==' ||
      twoChar === '!=' ||
      twoChar === '<=' ||
      twoChar === '>=' ||
      twoChar === '//' ||
      twoChar === '**' ||
      twoChar === '+=' ||
      twoChar === '-=' ||
      twoChar === '*=' ||
      twoChar === '/='
    ) {
      pushToken(tokens, 'operator', twoChar);
      expectDefName = false;
      i += 2;
      continue;
    }

    if ('+-*/%=<>!&|^~:,()[].{}'.includes(ch)) {
      pushToken(tokens, 'operator', ch);
      expectDefName = false;
      i++;
      continue;
    }

    pushToken(tokens, 'plain', ch);
    expectDefName = false;
    i++;
  }

  return tokens;
}

export function splitTokensByLine(tokens: PythonToken[]): PythonToken[][] {
  const lines: PythonToken[][] = [[]];
  for (const token of tokens) {
    if (!token.text.includes('\n')) {
      lines[lines.length - 1].push(token);
      continue;
    }
    const parts = token.text.split('\n');
    for (let idx = 0; idx < parts.length; idx++) {
      if (parts[idx].length > 0) {
        lines[lines.length - 1].push({ type: token.type, text: parts[idx] });
      }
      if (idx < parts.length - 1) {
        lines.push([]);
      }
    }
  }
  return lines;
}
