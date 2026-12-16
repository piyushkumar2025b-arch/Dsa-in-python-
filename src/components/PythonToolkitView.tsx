import { useEffect, useState } from 'react';
import { Copy } from 'lucide-react';
import { PYTHON_TOOLKIT, STUDY_ROUTINE } from '../data/pythonToolkit';
import { TOPIC_SYNTAX_MAP, TOPIC_SYNTAX_NOTES } from '../data/topicSyntax';
import type { TopicName } from '../types/dsa';
import { InlineCodeText } from './InlineCodeText';
import { PythonCode } from './PythonCode';

interface PythonToolkitViewProps {
  focusedTopic?: string | null;
  onSelectTopic?: (topic: TopicName) => void;
}

export function PythonToolkitView({
  focusedTopic,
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

  return (
    <section className="max-w-5xl mx-auto space-y-8">
      <div className="space-y-1">
        <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-slate-900 text-balance">
          Python Syntax Notes (18 Topics) &amp; Core Toolkit
        </h1>
        <p className="text-sm text-slate-600">
          Topic-by-topic Python 3 syntax patterns, gotchas, and commented templates alongside core built-ins.
        </p>
      </div>

      {/* 18-Topic Python Syntax Cheat Sheets */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Topic Python Syntax Notes
            </h2>
            <p className="text-xs text-slate-600">
              Pick any of the 18 DSA topics or expand all 18 cheat sheets at once.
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
            aria-label="18 DSA topics Python syntax"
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
            const copyId = `topic:${entry.topic}`;
            return (
              <div
                key={entry.topic}
                className="border border-slate-200 rounded-xl p-5 bg-slate-50/40 space-y-3.5"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {entry.topic}
                  </h3>
                  <p className="text-sm text-slate-700">{entry.summary}</p>
                </div>

                <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                  {entry.syntaxPoints.map((point) => (
                    <li key={point}>
                      <InlineCodeText text={point} />
                    </li>
                  ))}
                </ul>

                <div className="bg-amber-50/80 border border-amber-200 rounded-lg px-3.5 py-2 text-xs text-amber-950">
                  <span className="font-semibold">Common Python Gotcha:</span>{' '}
                  <InlineCodeText text={entry.gotcha} tone="amber" />
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
                  <div className="flex items-center justify-between gap-3 px-3.5 py-2 border-b border-slate-800 bg-slate-950/60">
                    <span className="font-mono text-xs text-slate-300">
                      Python 3 · {entry.topic}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(copyId, entry.code)}
                      aria-label={`Copy ${entry.topic} Python template`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-100 bg-slate-800 border border-slate-700 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      {copiedKey === copyId ? 'Copied' : 'Copy Code'}
                    </button>
                  </div>
                  <PythonCode code={entry.code} showLineNumbers={false} />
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

                <div className="relative bg-slate-900 border border-slate-800 rounded-lg overflow-hidden flex-1">
                  <PythonCode code={tool.snippet} showLineNumbers={false} className="p-3.5 pr-16" />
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
