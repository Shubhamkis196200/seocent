import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox, StatCard } from '../../components/ToolUI'

export default function HtmlMinifier() {
  const [input, setInput] = useState('')
  const minified = input.replace(/<!--[\s\S]*?-->/g, '').replace(/\n/g, '').replace(/\s{2,}/g, ' ').replace(/>\s+</g, '><').trim()
  const saved = input.length ? ((1 - minified.length / input.length) * 100).toFixed(1) : '0'

  return (
    <ToolLayout title="HTML Minifier" description="Minify HTML code by removing comments, extra whitespace, and line breaks. Reduce file size for faster loading."
      faqItems={[
        { q: 'What does HTML minification do?', a: 'It removes unnecessary whitespace, comments, and line breaks from HTML code to reduce file size.' },
        { q: 'Does minification affect functionality?', a: 'No, minified HTML renders identically in browsers. Only human readability is affected.' },
      ]}
    >
      <Textarea value={input} onChange={setInput} placeholder="Paste your HTML code here..." rows={10} label="Input HTML" />
      {input && (
        <div className="grid grid-cols-3 gap-3">
          <StatCard label="Original" value={`${input.length} chars`} />
          <StatCard label="Minified" value={`${minified.length} chars`} />
          <StatCard label="Saved" value={`${saved}%`} />
        </div>
      )}
      <ResultBox label="Minified HTML" value={minified} language="html" />
    </ToolLayout>
  )
}
