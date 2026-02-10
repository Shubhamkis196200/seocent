import { useState } from 'react'
import { ToolLayout, Textarea } from '../../components/ToolUI'
import { CopyButton } from '../../components/ToolUI'

function mdToHtml(md: string): string {
  return md
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
    .replace(/^(?!<[hulo])(.*\S.*)$/gm, '<p>$1</p>')
    .replace(/\n{2,}/g, '\n')
}

export default function MarkdownToHtml() {
  const [md, setMd] = useState('# Hello World\n\nThis is **bold** and *italic* text.\n\n- Item one\n- Item two\n\n[Link](https://seocent.com)')

  const html = mdToHtml(md)

  return (
    <ToolLayout title="Markdown to HTML" description="Convert Markdown syntax to HTML output.">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Markdown</label>
          <Textarea value={md} onChange={setMd} placeholder="Write markdown..." rows={12} />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-sm font-medium text-gray-700">HTML Output</label>
            <CopyButton text={html} />
          </div>
          <pre className="w-full border border-gray-300 rounded-xl p-4 text-sm font-mono bg-gray-50 h-72 overflow-y-auto whitespace-pre-wrap">{html}</pre>
        </div>
      </div>
      <div className="mt-6">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Preview:</h3>
        <div className="border border-gray-200 rounded-xl p-4 prose max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </ToolLayout>
  )
}
