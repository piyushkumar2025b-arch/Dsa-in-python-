import { useEffect, useState } from 'react';
import { Copy } from 'lucide-react';
import { PYTHON_TOOLKIT, STUDY_ROUTINE } from '../data/pythonToolkit';
import { TOPIC_SYNTAX_MAP, TOPIC_SYNTAX_NOTES } from '../data/topicSyntax';
import { LANGUAGE_BASICS_COMPARISON } from '../data/topicSyntaxMulti';
import type { CodeLanguage, TopicName } from '../types/dsa';
import { getLanguageLabel } from '../utils/studyLogic';
import { InlineCodeText } from './InlineCodeText';
import { CodeBlock } from './PythonCode';

interface PythonToolkitViewProps {
  focusedTopic?: string | null;
  language: CodeLanguage;
  onChangeLanguage: (lang: CodeLanguage) => void;
  onSelectTopic?: (topic: TopicName) => void;
}

const LANGUAGE_TABS: { id: CodeLanguage; label: string }[] = [
  { id: 'python', label: 'Python 3' },
  { id: 'c', label: 'C' },
  { id: 'cpp', label: 'C++' },
];

export function PythonToolkitView({
  focusedTopic,
  language,
  onChangeLanguage,
  onSelectTopic,
}: PythonToolkitViewProps) {
  const [selectedTopic, setSelectedTopic] = useState<TopicName>(
    focusedTopic && TOPIC_SYNTAX_MAP[focusedTopic]
      ? (focusedTopic as TopicName)
      : TOPIC_SYNTAX_NOTES[0].topic,
  );
  const [showAllTopics, setShowAllTopics] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (focusedTopic && TOPIC_SYNTAX_MAP[focusedTopic]) {
      setSelectedTopic(focusedTopic as TopicName);
      setShowAllTopics(false);
    }
  }, [focusedTopic]);

  const handleCopy = async (key: string, snippet: string) => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(snippet);
        copied = true;
      }
    } catch {
      // Fall back to execCommand inside sandboxed iframes
    }
    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = snippet;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }
    if (copied) {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1500);
    }
  };

  const activeEntry =
    TOPIC_SYNTAX_MAP[selectedTopic] ?? TOPIC_SYNTAX_NOTES[0];
  const visibleEntries = showAllTopics ? TOPIC_SYNTAX_NOTES : [activeEntry];
  const activeLanguageLabel = getLanguageLabel(language);
  const gotchaLabel =
    language === 'c'
      ? 'Common C Gotcha:'
      : language === 'cpp'
        ? 'Common C++ Gotcha:'
        : 'Common Python Gotcha:';

  return (
    <section className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Syntax Guide (Python 3, C &amp; C++)
          </h1>
          <p className="text-sm text-slate-600">
            Side-by-side DSA basics plus 18 topic cheat sheets, gotchas, and commented templates in {activeLanguageLabel}.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Syntax guide language"
          className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start shrink-0"
        >
          {LANGUAGE_TABS.map((tab) => {
            const isSelected = language === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onChangeLanguage(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Python vs C vs C++ Quick Comparison Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Python vs C vs C++ DSA Quick Reference
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Translate core data structures and helpers across all three languages at a glance.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="py-2.5 px-4 font-semibold whitespace-nowrap">Concept</th>
                <th className="py-2.5 px-4 font-semibold whitespace-nowrap">Python 3</th>
                <th className="py-2.5 px-4 font-semibold whitespace-nowrap">C (C99)</th>
                <th className="py-2.5 px-4 font-semibold whitespace-nowrap">C++17 STL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {LANGUAGE_BASICS_COMPARISON.map((row) => (
                <tr key={row.concept} className="hover:bg-slate-50/70">
                  <td className="py-2.5 px-4 font-medium text-slate-900 whitespace-nowrap">
                    {row.concept}
                  </td>
                  <td className="py-2.5 px-4 font-mono text-slate-800">{row.python}</td>
                  <td className="py-2.5 px-4 font-mono text-slate-800">{row.c}</td>
                  <td className="py-2.5 px-4 font-mono text-slate-800">{row.cpp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 18-Topic Multi-Language Syntax Cheat Sheets */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Topic {activeLanguageLabel} Syntax Notes
            </h2>
            <p className="text-xs text-slate-600">
              Pick any of the 18 DSA topics or expand all 18 {activeLanguageLabel} cheat sheets at once.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAllTopics((prev) => !prev)}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
          >
            {showAllTopics ? 'Single Topic View' : 'Show All 18 Topics'}
          </button>
        </div>

        {!showAllTopics && (
          <div
            role="tablist"
            aria-label="18 DSA topics syntax"
            className="flex flex-wrap gap-1.5"
          >
            {TOPIC_SYNTAX_NOTES.map((entry) => {
              const isSelected = entry.topic === activeEntry.topic;
              return (
                <button
                  key={entry.topic}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedTopic(entry.topic);
                    onSelectTopic?.(entry.topic);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {entry.topic}
                </button>
              );
            })}
          </div>
        )}

        <div className="space-y-5">
          {visibleEntries.map((entry) => {
            const detail =
              language === 'c'
                ? entry.c ?? entry
                : language === 'cpp'
                  ? entry.cpp ?? entry
                  : entry;
            const copyId = `topic:${language}:${entry.topic}`;

            return (
              <div
                key={entry.topic}
                className="border border-slate-200 rounded-xl p-5 bg-slate-50/40 space-y-3.5"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {entry.topic}
                  </h3>
                  <p className="text-sm text-slate-700">{detail.summary}</p>
                </div>

                <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                  {detail.syntaxPoints.map((point) => (
                    <li key={point}>
                      <InlineCodeText text={point} />
                    </li>
                  ))}
                </ul>

                <div className="bg-amber-50/80 border border-amber-200 rounded-lg px-3.5 py-2 text-xs text-amber-950">
                  <span className="font-semibold">{gotchaLabel}</span>{' '}
                  <InlineCodeText text={detail.gotcha} tone="amber" />
                </div>

                <div className="bg-[#0B1120] border border-slate-800 rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between gap-3 px-4 py-2 border-b border-slate-800 bg-slate-950/70">
                    <span className="font-mono text-xs text-slate-300">
                      {activeLanguageLabel} · {entry.topic}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(copyId, detail.code)}
                      aria-label={`Copy ${entry.topic} ${activeLanguageLabel} template`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-100 bg-slate-800 border border-slate-700 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      {copiedKey === copyId ? 'Copied' : 'Copy Code'}
                    </button>
                  </div>
                  <CodeBlock language={language} code={detail.code} showLineNumbers={false} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Study routine */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="font-display text-base font-semibold text-slate-900">
          Daily Study Routine
        </h2>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700">
          {STUDY_ROUTINE.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      {/* Essential Python Tools */}
      <div className="space-y-3">
        <h2 className="font-display text-lg font-semibold text-slate-900">
          Core Python Standard-Library Tools
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PYTHON_TOOLKIT.map((tool) => {
            const copyId = `tool:${tool.name}`;
            return (
              <div
                key={tool.name}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {tool.name}
                    </h3>
                    <span className="font-mono text-[11px] text-slate-500 truncate">
                      {tool.importPath}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">{tool.purpose}</p>
                </div>

                <div className="relative bg-[#0B1120] border border-slate-800 rounded-lg overflow-hidden flex-1">
                  <CodeBlock
                    language="python"
                    code={tool.snippet}
                    showLineNumbers={false}
                    className="p-3.5 pr-16"
                  />
                  <button
                    type="button"
                    onClick={() => handleCopy(copyId, tool.snippet)}
                    aria-label={`Copy ${tool.name} snippet`}
                    className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-100 hover:bg-slate-700 bg-slate-800 border border-slate-700 rounded"
                  >
                    <Copy className="w-3 h-3" />
                    {copiedKey === copyId ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
