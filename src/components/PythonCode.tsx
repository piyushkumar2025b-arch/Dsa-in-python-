import { useMemo } from 'react';
import {
  splitTokensByLine,
  tokenizePython,
  type PythonTokenType,
} from '../utils/pythonHighlight';

interface PythonCodeProps {
  code: string;
  showLineNumbers?: boolean;
  className?: string;
}

const TOKEN_CLASS: Record<PythonTokenType, string> = {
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

export function PythonCode({
  code,
  showLineNumbers = true,
  className = '',
}: PythonCodeProps) {
  const lines = useMemo(() => splitTokensByLine(tokenizePython(code)), [code]);

  return (
    <pre
      className={`p-4 font-mono text-xs leading-relaxed text-slate-100 overflow-x-auto ${className}`}
    >
      <code>
        {lines.map((lineTokens, lineIdx) => (
          <span key={lineIdx} className="block">
            {showLineNumbers && (
              <span
                aria-hidden="true"
                className="inline-block w-7 pr-3 text-right select-none text-slate-600 tabular-nums"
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
