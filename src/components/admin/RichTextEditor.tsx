import { Bold, Heading2, Heading3, Italic, Link as LinkIcon, List, ListOrdered, Quote, Table } from 'lucide-react';
import { useRef } from 'react';

interface RichTextEditorProps {
  value: string;
  onChange: (next: string) => void;
  dir?: 'ltr' | 'rtl';
  placeholder?: string;
}

export function RichTextEditor({ value, onChange, dir = 'ltr', placeholder }: RichTextEditorProps) {
  const ref = useRef<HTMLTextAreaElement>(null);

  const insertSnippet = (before: string, after = '', defaultText = '') => {
    const el = ref.current;
    if (!el) return;
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const selected = value.slice(start, end) || defaultText;
    const next = value.slice(0, start) + before + selected + after + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + before.length + selected.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const buttons = [
    { icon: Heading2, label: 'H2', onClick: () => insertSnippet('<h2>', '</h2>\n', 'Heading') },
    { icon: Heading3, label: 'H3', onClick: () => insertSnippet('<h3>', '</h3>\n', 'Subheading') },
    { icon: Bold, label: 'Bold', onClick: () => insertSnippet('<strong>', '</strong>', 'text') },
    { icon: Italic, label: 'Italic', onClick: () => insertSnippet('<em>', '</em>', 'text') },
    { icon: List, label: 'Bullets', onClick: () => insertSnippet('<ul>\n  <li>', '</li>\n</ul>\n', 'Item') },
    { icon: ListOrdered, label: 'Numbered', onClick: () => insertSnippet('<ol>\n  <li>', '</li>\n</ol>\n', 'Item') },
    { icon: Quote, label: 'Quote', onClick: () => insertSnippet('<blockquote>', '</blockquote>\n', 'Quotation') },
    {
      icon: LinkIcon,
      label: 'Link',
      onClick: () => insertSnippet('<a href="https://example.com" target="_blank" rel="noopener noreferrer">', '</a>', 'Source link'),
    },
    {
      icon: Table,
      label: 'Table',
      onClick: () =>
        insertSnippet(
          '<table>\n  <thead><tr><th>Column A</th><th>Column B</th></tr></thead>\n  <tbody>\n    <tr><td>',
          '</td><td>Value</td></tr>\n  </tbody>\n</table>\n',
          'Value'
        ),
    },
  ];

  return (
    <div className="border border-[#0B392D]/18 rounded-lg overflow-hidden bg-white">
      <div className="flex flex-wrap items-center gap-1 p-2 bg-[#F7F3E9] border-b border-[#0B392D]/12">
        {buttons.map((b) => {
          const Icon = b.icon;
          return (
            <button
              key={b.label}
              type="button"
              title={b.label}
              aria-label={b.label}
              onClick={b.onClick}
              className="p-1.5 rounded text-[#0B392D] hover:bg-white transition-colors cursor-pointer"
            >
              <Icon className="w-3.5 h-3.5" />
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => insertSnippet('<span class="ar-quote">', '</span>\n', 'النص العربي')}
          className="px-2 py-1 text-xs font-arabic font-bold text-[#0B392D] hover:bg-white rounded cursor-pointer"
        >
          عربي
        </button>
        <button
          type="button"
          onClick={() => insertSnippet('<div class="note-box"><strong>Note:</strong> ', '</div>\n', 'Important note')}
          className="px-2 py-1 text-[11px] font-medium text-[#0B392D] hover:bg-white rounded cursor-pointer"
        >
          Note
        </button>
      </div>
      <textarea
        ref={ref}
        rows={9}
        dir={dir}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full px-3.5 py-3 text-sm focus:outline-none resize-y ${dir === 'rtl' ? 'font-arabic text-base' : ''}`}
      />
    </div>
  );
}
