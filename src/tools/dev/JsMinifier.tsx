import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox, StatCard } from '../../components/ToolUI'

export default function JsMinifier() {
  const [input, setInput] = useState('')
  const minified = input.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*([{}();=,:<>!&|+\-*/])\s*/g, '$1').replace(/\s{2,}/g, ' ').trim()
  const saved = input.length ? ((1 - minified.length / input.length) * 100).toFixed(1) : '0'

  return (
    <ToolLayout title="JavaScript Minifier" description="Basic JavaScript minification: removes comments and extra whitespace. For production, use tools like Terser or esbuild."
      faqItems={[
        { q: 'Is this production-ready minification?', a: 'This performs basic minification (comment/whitespace removal). For advanced optimization like variable renaming, use Terser or webpack.' },
        { q: 'Does minification change behavior?', a: 'Proper minification preserves functionality. However, always test your code after minification.' },
      ]}
    >
      <Textarea value={input} onChange={setInput} placeholder="Paste your JavaScript code here..." rows={10} label="Input JavaScript" />
      {input && (
        <div className="grid grid-cols-3 gap-3">
          <StatCard label="Original" value={`${input.length} chars`} />
          <StatCard label="Minified" value={`${minified.length} chars`} />
          <StatCard label="Saved" value={`${saved}%`} />
        </div>
      )}
      <ResultBox label="Minified JavaScript" value={minified} language="js" />
    </ToolLayout>
  )
}
