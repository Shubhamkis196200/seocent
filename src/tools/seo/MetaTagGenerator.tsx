import { useState } from 'react'
import { ToolLayout, InputField, ResultBox } from '../../components/ToolUI'

export default function MetaTagGenerator() {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [keywords, setKeywords] = useState('')
  const [author, setAuthor] = useState('')
  const [viewport, setViewport] = useState(true)
  const [charset, setCharset] = useState(true)

  const output = [
    charset ? '<meta charset="UTF-8">' : '',
    viewport ? '<meta name="viewport" content="width=device-width, initial-scale=1.0">' : '',
    title ? `<title>${title}</title>` : '',
    desc ? `<meta name="description" content="${desc}">` : '',
    keywords ? `<meta name="keywords" content="${keywords}">` : '',
    author ? `<meta name="author" content="${author}">` : '',
  ].filter(Boolean).join('\n')

  return (
    <ToolLayout title="Meta Tag Generator" description="Generate complete HTML meta tags for your web pages.">
      <div className="space-y-1">
        <InputField label="Page Title" value={title} onChange={setTitle} placeholder="My Awesome Page" />
        {title && <div className="text-xs text-gray-400 mb-2">{title.length}/60 characters</div>}
        <InputField label="Description" value={desc} onChange={setDesc} placeholder="A brief description of your page..." />
        {desc && <div className="text-xs text-gray-400 mb-2">{desc.length}/160 characters</div>}
        <InputField label="Keywords (comma separated)" value={keywords} onChange={setKeywords} placeholder="seo, tools, free" />
        <InputField label="Author" value={author} onChange={setAuthor} placeholder="John Doe" />
        <div className="flex gap-4 mt-2">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={charset} onChange={e => setCharset(e.target.checked)} /> UTF-8 Charset</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={viewport} onChange={e => setViewport(e.target.checked)} /> Viewport</label>
        </div>
      </div>
      <ResultBox label="Generated Meta Tags" value={output} />
    </ToolLayout>
  )
}
