import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function JsonFormatter() {
  const [input, setInput] = useState('')
  const [indent, setIndent] = useState(2)
  const [error, setError] = useState('')

  const format = () => {
    try {
      const parsed = JSON.parse(input)
      setError('')
      return JSON.stringify(parsed, null, indent)
    } catch (e: any) {
      setError(e.message)
      return ''
    }
  }

  const minify = () => {
    try {
      return JSON.stringify(JSON.parse(input))
    } catch { return '' }
  }

  const formatted = input ? format() : ''

  return (
    <ToolLayout title="JSON Formatter & Validator" description="Format, validate, and minify JSON data. Beautify messy JSON with customizable indentation."
      faqItems={[
        { q: 'What is JSON?', a: 'JSON (JavaScript Object Notation) is a lightweight data-interchange format. It is easy for humans to read/write and machines to parse/generate.' },
        { q: 'How do I validate JSON?', a: 'Paste your JSON above. If it\'s valid, it will be formatted. If invalid, an error message will show the issue.' },
      ]}
    >
      <Textarea value={input} onChange={v => { setInput(v); setError('') }} placeholder='{"key": "value", "array": [1, 2, 3]}' rows={10} label="Input JSON" />
      {error && <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-600">❌ {error}</div>}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Indent:</span>
          {[2, 4].map(n => (
            <button key={n} onClick={() => setIndent(n)} className={`px-3 py-1 rounded-lg text-sm ${indent === n ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>{n} spaces</button>
          ))}
          <button onClick={() => setIndent(0)} className={`px-3 py-1 rounded-lg text-sm ${indent === 0 ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>Tab</button>
        </div>
      </div>
      {formatted && <ResultBox label="Formatted JSON" value={formatted} language="json" />}
      {input && !error && <ResultBox label="Minified" value={minify()} language="json" />}
    </ToolLayout>
  )
}
