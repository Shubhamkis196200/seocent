import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function CssMinifier() {
  const [input, setInput] = useState('')
  const minified = input.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,])\s*/g, '$1').replace(/;}/g, '}').trim()
  const saved = input.length ? ((1 - minified.length / input.length) * 100).toFixed(1) : '0'

  return (
    <ToolLayout title="CSS Minifier" description="Minify CSS code for production use.">
      <Textarea value={input} onChange={setInput} placeholder="Paste CSS here..." rows={8} />
      {input && <p className="text-sm text-gray-500 mt-2">Saved {saved}% ({input.length} → {minified.length} chars)</p>}
      <ResultBox label="Minified CSS" value={minified} />
    </ToolLayout>
  )
}
