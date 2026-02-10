import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function HtmlMinifier() {
  const [input, setInput] = useState('')
  const minified = input.replace(/\n/g, '').replace(/\s{2,}/g, ' ').replace(/>\s+</g, '><').trim()
  const saved = input.length ? ((1 - minified.length / input.length) * 100).toFixed(1) : '0'

  return (
    <ToolLayout title="HTML Minifier" description="Minify HTML code to reduce file size.">
      <Textarea value={input} onChange={setInput} placeholder="Paste HTML here..." rows={8} />
      {input && <p className="text-sm text-gray-500 mt-2">Saved {saved}% ({input.length} → {minified.length} chars)</p>}
      <ResultBox label="Minified HTML" value={minified} />
    </ToolLayout>
  )
}
