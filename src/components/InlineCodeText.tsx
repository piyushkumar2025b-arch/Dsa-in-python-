interface InlineCodeTextProps {
  text: string;
  tone?: 'slate' | 'amber';
}

export function InlineCodeText({ text, tone = 'slate' }: InlineCodeTextProps) {
  const parts = text.split(/(`[^`]+`)/g);
  const codeClass =
    tone === 'amber'
      ? 'font-mono text-[11px] bg-amber-100/80 text-amber-950 px-1 py-0.5 rounded border border-amber-200/80'
      : 'font-mono text-[11px] bg-slate-100 text-slate-900 px-1 py-0.5 rounded border border-slate-200';

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code key={`${idx}-${part}`} className={codeClass}>
              {part.slice(1, -1)}
            </code>
          );
        }
        return <span key={`${idx}-${part}`}>{part}</span>;
      })}
    </>
  );
}
