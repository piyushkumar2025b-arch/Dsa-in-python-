import { useState } from 'react';
import { Copy } from 'lucide-react';
import { PYTHON_TOOLKIT, STUDY_ROUTINE } from '../data/pythonToolkit';
import { PythonCode } from './PythonCode';

export function PythonToolkitView() {
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const handleCopy = async (name: string, snippet: string) => {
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
      setCopiedName(name);
      window.setTimeout(() => setCopiedName(null), 1500);
    }
  };

  return (
    <section className="max-w-5xl mx-auto space-y-8">
      <div className="space-y-1">
        <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-slate-900 text-balance">
          Python DSA Toolkit &amp; Study Routine
        </h1>
        <p className="text-sm text-slate-600">
          Keep these core built-ins and standard-library helpers fluent while solving.
        </p>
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PYTHON_TOOLKIT.map((tool) => (
          <div
            key={tool.name}
            className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-3"
          >
            <div className="space-y-1">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  {tool.name}
                </h2>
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
                onClick={() => handleCopy(tool.name, tool.snippet)}
                aria-label={`Copy ${tool.name} snippet`}
                className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-100 hover:bg-slate-700 bg-slate-800 border border-slate-700 rounded"
              >
                <Copy className="w-3 h-3" />
                {copiedName === tool.name ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
