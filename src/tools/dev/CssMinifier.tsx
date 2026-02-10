import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox, StatCard } from '../../components/ToolUI'

export default function CssMinifier() {
  const [input, setInput] = useState('')
  const minified = input.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*([{}:;,>~+])\s*/g, '$1').replace(/;\}/g, '}').replace(/\s{2,}/g, ' ').trim()
  const saved = input.length ? ((1 - minified.length / input.length) * 100).toFixed(1) : '0'

  return (
    <ToolLayout title="CSS Minifier" description="Minify CSS code by removing comments, whitespace, and unnecessary characters. Optimize for production."
      faqItems={[
        { q: 'What does CSS minification do?', a: 'Removes comments, extra whitespace, and unnecessary semicolons/characters to reduce file size.' },
        { q: 'Should I minify CSS in production?', a: 'Yes! Minified CSS loads faster and improves Core Web Vitals scores.' },
      ]}
    >
      <Textarea value={input} onChange={setInput} placeholder="Paste your CSS code here..." rows={10} label="Input CSS" />
      {input && (
        <div className="grid grid-cols-3 gap-3">
          <StatCard label="Original" value={`${input.length} chars`} />
          <StatCard label="Minified" value={`${minified.length} chars`} />
          <StatCard label="Saved" value={`${saved}%`} />
        </div>
      )}
      <ResultBox label="Minified CSS" value={minified} language="css" />
    </ToolLayout>
  )
}
