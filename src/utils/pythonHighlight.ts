import type { CodeLanguage } from '../types/dsa';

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

export type CodeTokenType = PythonTokenType;

export interface PythonToken {
  type: PythonTokenType;
  text: string;
}

export type CodeToken = PythonToken;

const PY_KEYWORDS = new Set([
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

const PY_CONSTANTS = new Set(['True', 'False', 'None', 'self', 'cls']);

const PY_BUILTINS = new Set([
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

const C_KEYWORDS = new Set([
  'auto',
  'break',
  'case',
  'char',
  'const',
  'continue',
  'default',
  'do',
  'double',
  'else',
  'enum',
  'extern',
  'float',
  'for',
  'goto',
  'if',
  'inline',
  'int',
  'long',
  'register',
  'restrict',
  'return',
  'short',
  'signed',
  'sizeof',
  'static',
  'struct',
  'switch',
  'typedef',
  'union',
  'unsigned',
  'void',
  'volatile',
  'while',
  'bool',
  'size_t',
  'int8_t',
  'int16_t',
  'int32_t',
  'int64_t',
  'uint8_t',
  'uint16_t',
  'uint32_t',
  'uint64_t',
]);

const CPP_EXTRA_KEYWORDS = new Set([
  'alignas',
  'alignof',
  'and',
  'and_eq',
  'asm',
  'bitand',
  'bitor',
  'bool',
  'catch',
  'class',
  'compl',
  'concept',
  'consteval',
  'constexpr',
  'constinit',
  'const_cast',
  'co_await',
  'co_return',
  'co_yield',
  'decltype',
  'delete',
  'dynamic_cast',
  'explicit',
  'export',
  'friend',
  'mutable',
  'namespace',
  'new',
  'noexcept',
  'not',
  'not_eq',
  'operator',
  'or',
  'or_eq',
  'private',
  'protected',
  'public',
  'reinterpret_cast',
  'requires',
  'static_assert',
  'static_cast',
  'template',
  'throw',
  'try',
  'typeid',
  'typename',
  'using',
  'virtual',
  'xor',
  'xor_eq',
]);

const C_CONSTANTS = new Set(['true', 'false', 'NULL', 'nullptr', 'this']);

const C_BUILTINS = new Set([
  'printf',
  'scanf',
  'malloc',
  'calloc',
  'realloc',
  'free',
  'memset',
  'memcpy',
  'memmove',
  'qsort',
  'bsearch',
  'strlen',
  'strcmp',
  'strncmp',
  'strcpy',
  'strncpy',
  'sprintf',
  'snprintf',
  'abs',
  'labs',
  'llabs',
  'tolower',
  'toupper',
  'isalnum',
  'isalpha',
  'isdigit',
  'INT_MAX',
  'INT_MIN',
  'LLONG_MAX',
  'LLONG_MIN',
  'ListNode',
  'TreeNode',
  'Node',
]);

const CPP_BUILTINS = new Set([
  ...C_BUILTINS,
  'std',
  'vector',
  'string',
  'string_view',
  'unordered_map',
  'unordered_set',
  'map',
  'set',
  'multimap',
  'multiset',
  'stack',
  'queue',
  'deque',
  'priority_queue',
  'pair',
  'tuple',
  'array',
  'list',
  'bitset',
  'greater',
  'less',
  'function',
  'sort',
  'stable_sort',
  'reverse',
  'min',
  'max',
  'minmax',
  'swap',
  'lower_bound',
  'upper_bound',
  'binary_search',
  'accumulate',
  'fill',
  'find',
  'count',
  'make_pair',
  'make_tuple',
  'to_string',
  'stoi',
  'stoll',
  'push_back',
  'pop_back',
  'emplace_back',
  'push',
  'pop',
  'top',
  'front',
  'back',
  'begin',
  'end',
  'size',
  'empty',
  'clear',
  'insert',
  'erase',
  'contains',
  'first',
  'second',
  'cout',
  'cin',
  'endl',
  'numeric_limits',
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
      } else if (PY_KEYWORDS.has(word)) {
        type = 'keyword';
        if (word === 'def' || word === 'class') {
          expectDefName = true;
        }
      } else if (PY_CONSTANTS.has(word)) {
        type = 'constant';
      } else if (PY_BUILTINS.has(word)) {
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

export function tokenizeCLike(code: string, lang: 'c' | 'cpp'): PythonToken[] {
  const tokens: PythonToken[] = [];
  const n = code.length;
  const builtins = lang === 'cpp' ? CPP_BUILTINS : C_BUILTINS;
  let i = 0;
  let expectTypeDefName = false;

  while (i < n) {
    const ch = code[i];

    // Whitespace
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
      let j = i + 1;
      while (j < n && (code[j] === ' ' || code[j] === '\t' || code[j] === '\n' || code[j] === '\r')) {
        j++;
      }
      pushToken(tokens, 'plain', code.slice(i, j));
      i = j;
      continue;
    }

    // Single-line comment // ...
    if (ch === '/' && i + 1 < n && code[i + 1] === '/') {
      let j = i + 2;
      while (j < n && code[j] !== '\n') {
        j++;
      }
      pushToken(tokens, 'comment', code.slice(i, j));
      expectTypeDefName = false;
      i = j;
      continue;
    }

    // Block comment /* ... */
    if (ch === '/' && i + 1 < n && code[i + 1] === '*') {
      let j = i + 2;
      while (j + 1 < n && !(code[j] === '*' && code[j + 1] === '/')) {
        j++;
      }
      j = j + 1 < n ? j + 2 : n;
      pushToken(tokens, 'comment', code.slice(i, j));
      expectTypeDefName = false;
      i = j;
      continue;
    }

    // Preprocessor directive (#include, #define, etc.)
    if (ch === '#') {
      let j = i + 1;
      while (j < n && (isIdentPart(code[j]) || code[j] === ' ' || code[j] === '\t')) {
        if (code[j] === ' ' || code[j] === '\t') {
          break;
        }
        j++;
      }
      pushToken(tokens, 'decorator', code.slice(i, j));
      expectTypeDefName = false;
      i = j;
      continue;
    }

    // String or character literal
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      while (j < n) {
        if (code[j] === '\\' && j + 1 < n) {
          j += 2;
          continue;
        }
        if (code[j] === quote || code[j] === '\n') {
          if (code[j] === quote) j++;
          break;
        }
        j++;
      }
      pushToken(tokens, 'string', code.slice(i, j));
      expectTypeDefName = false;
      i = j;
      continue;
    }

    // Number literal (hex, binary, int, long/unsigned/float suffixes)
    if (isDigit(ch)) {
      let j = i + 1;
      while (
        j < n &&
        (isDigit(code[j]) ||
          code[j] === '.' ||
          code[j] === "'" ||
          code[j] === 'x' ||
          code[j] === 'X' ||
          code[j] === 'b' ||
          code[j] === 'B' ||
          code[j] === 'u' ||
          code[j] === 'U' ||
          code[j] === 'l' ||
          code[j] === 'L' ||
          code[j] === 'f' ||
          code[j] === 'F' ||
          (code[j] >= 'a' && code[j] <= 'f') ||
          (code[j] >= 'A' && code[j] <= 'F'))
      ) {
        j++;
      }
      pushToken(tokens, 'number', code.slice(i, j));
      expectTypeDefName = false;
      i = j;
      continue;
    }

    // Identifier / Keyword / Builtin / Constant / Function Call
    if (isIdentStart(ch)) {
      let j = i + 1;
      while (j < n && isIdentPart(code[j])) {
        j++;
      }
      const word = code.slice(i, j);
      let type: PythonTokenType = 'plain';

      if (expectTypeDefName) {
        type = 'defname';
        expectTypeDefName = false;
      } else if (C_KEYWORDS.has(word) || (lang === 'cpp' && CPP_EXTRA_KEYWORDS.has(word))) {
        type = 'keyword';
        if (word === 'struct' || word === 'class') {
          expectTypeDefName = true;
        }
      } else if (C_CONSTANTS.has(word)) {
        type = 'constant';
      } else if (builtins.has(word)) {
        type = 'builtin';
      } else if (j < n && code[j] === '(') {
        type = 'call';
      }

      pushToken(tokens, type, word);
      i = j;
      continue;
    }

    // Multi-char operators
    const twoChar = i + 1 < n ? code.slice(i, i + 2) : '';
    if (
      twoChar === '->' ||
      twoChar === '::' ||
      twoChar === '<<' ||
      twoChar === '>>' ||
      twoChar === '==' ||
      twoChar === '!=' ||
      twoChar === '<=' ||
      twoChar === '>=' ||
      twoChar === '&&' ||
      twoChar === '||' ||
      twoChar === '++' ||
      twoChar === '--' ||
      twoChar === '+=' ||
      twoChar === '-=' ||
      twoChar === '*=' ||
      twoChar === '/=' ||
      twoChar === '%='
    ) {
      pushToken(tokens, 'operator', twoChar);
      expectTypeDefName = false;
      i += 2;
      continue;
    }

    if ('+-*/%=<>!&|^~:,;()[].{}?'.includes(ch)) {
      pushToken(tokens, 'operator', ch);
      expectTypeDefName = false;
      i++;
      continue;
    }

    pushToken(tokens, 'plain', ch);
    expectTypeDefName = false;
    i++;
  }

  return tokens;
}

export function tokenizeCode(code: string, language: CodeLanguage = 'python'): PythonToken[] {
  if (language === 'python') return tokenizePython(code);
  return tokenizeCLike(code, language);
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
