import { useMemo } from 'react';
import type { CodeLanguage } from '../types/dsa';
import {
  splitTokensByLine,
  tokenizeCode,
  type CodeTokenType,
} from '../utils/pythonHighlight';

interface CodeBlockProps {
  code: string;
  language?: CodeLanguage;
  showLineNumbers?: boolean;
  wrapLines?: boolean;
  className?: string;
}

const TOKEN_CLASS: Record<CodeTokenType, string> = {
  keyword: 'text-violet-300 font-medium',
  builtin: 'text-cyan-300',
  constant: 'text-amber-300',
  defname: 'text-sky-300 font-medium',
  call: 'text-sky-200',
  decorator: 'text-amber-300',
  string: 'text-emerald-300',
  comment: 'text-slate-400 italic',
  number: 'text-orange-300',
  operator: 'text-slate-300',
  plain: 'text-slate-100',
};

export function CodeBlock({
  code,
  language = 'python',
  showLineNumbers = true,
  wrapLines = false,
  className = '',
}: CodeBlockProps) {
  const lines = useMemo(
    () => splitTokensByLine(tokenizeCode(code, language)),
    [code, language],
  );

  return (
    <pre
      className={`p-4 md:p-5 font-mono text-[13px] leading-[1.65] text-slate-100 ${
        wrapLines ? 'whitespace-pre-wrap break-words' : 'overflow-x-auto'
      } ${className}`}
    >
      <code>
        {lines.map((lineTokens, lineIdx) => (
          <span
            key={lineIdx}
            className="block rounded px-1.5 -mx-1.5 hover:bg-white/[0.04] transition-colors"
          >
            {showLineNumbers && (
              <span
                aria-hidden="true"
                className="inline-block w-8 pr-3.5 text-right select-none text-slate-500 tabular-nums"
              >
                {lineIdx + 1}
              </span>
            )}
            {lineTokens.length === 0
              ? ' '
              : lineTokens.map((tok, tokIdx) => (
                  <span key={tokIdx} className={TOKEN_CLASS[tok.type]}>
                    {tok.text}
                  </span>
                ))}
          </span>
        ))}
      </code>
    </pre>
  );
}

export function PythonCode(props: Omit<CodeBlockProps, 'language'> & { language?: CodeLanguage }) {
  return <CodeBlock {...props} />;
}
