import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function JsMinifier() {
  const [input, setInput] = useState('')
  const minified = input
    .replace(/\/\/.*$/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\n/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s*([=+\-*/{};:,<>!&|?])\s*/g, '$1')
    .trim()
  const saved = input.length ? ((1 - minified.length / input.length) * 100).toFixed(1) : '0'

  return (
    <ToolLayout title="JavaScript Minifier" description="Basic JavaScript minification — removes comments and whitespace.">
      <Textarea value={input} onChange={setInput} placeholder="Paste JavaScript here..." rows={8} />
      {input && <p className="text-sm text-gray-500 mt-2">Saved {saved}% ({input.length} → {minified.length} chars)</p>}
      <ResultBox label="Minified JS" value={minified} />
    </ToolLayout>
  )
}
