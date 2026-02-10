import { useState } from 'react'
import { ToolLayout, Textarea } from '../../components/ToolUI'

export default function RegexTester() {
  const [pattern, setPattern] = useState('')
  const [flags, setFlags] = useState('g')
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  let matches: RegExpMatchArray[] = []
  try {
    if (pattern) {
      const re = new RegExp(pattern, flags)
      let m: RegExpExecArray | null
      while ((m = re.exec(text)) !== null) {
        matches.push(m)
        if (!re.global) break
      }
    }
    if (error) setError('')
  } catch (e: any) { if (!error) setError(e.message) }

  const highlighted = (() => {
    if (!pattern || !text || matches.length === 0) return text
    let result = ''
    let last = 0
    matches.forEach(m => {
      result += text.slice(last, m.index!) + `【${m[0]}】`
      last = m.index! + m[0].length
    })
    result += text.slice(last)
    return result
  })()

  return (
    <ToolLayout title="Regex Tester" description="Test regex patterns with match highlighting.">
      <div className="flex gap-2 mb-3">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Pattern</label>
          <input value={pattern} onChange={e => { setPattern(e.target.value); setError('') }} placeholder="[a-z]+" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-mono" />
        </div>
        <div className="w-24">
          <label className="block text-sm font-medium text-gray-700 mb-1">Flags</label>
          <input value={flags} onChange={e => setFlags(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-mono" />
        </div>
      </div>
      {error && <div className="text-sm text-red-600 mb-2">❌ {error}</div>}
      <Textarea value={text} onChange={setText} placeholder="Enter test string..." rows={4} />
      <div className="mt-4 text-sm text-gray-500">{matches.length} match{matches.length !== 1 ? 'es' : ''} found</div>
      {text && (
        <div className="mt-2 bg-gray-50 border border-gray-200 rounded-xl p-4">
          <pre className="text-sm font-mono whitespace-pre-wrap">{highlighted}</pre>
        </div>
      )}
      {matches.length > 0 && (
        <div className="mt-4">
          <h3 className="text-sm font-bold text-gray-700 mb-2">Matches:</h3>
          <div className="space-y-1">
            {matches.map((m, i) => (
              <div key={i} className="text-sm font-mono bg-blue-50 border border-blue-100 rounded-lg px-3 py-1">
                [{m.index}] "{m[0]}"
              </div>
            ))}
          </div>
        </div>
      )}
    </ToolLayout>
  )
}
