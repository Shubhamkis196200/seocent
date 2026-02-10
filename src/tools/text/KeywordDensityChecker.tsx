import { useState } from 'react'
import { ToolLayout, Textarea } from '../../components/ToolUI'

function getNgrams(words: string[], n: number): Map<string, number> {
  const map = new Map<string, number>()
  for (let i = 0; i <= words.length - n; i++) {
    const phrase = words.slice(i, i + n).join(' ')
    map.set(phrase, (map.get(phrase) || 0) + 1)
  }
  return map
}

export default function KeywordDensityChecker() {
  const [text, setText] = useState('')
  const words = text.trim().toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean)
  const wc = words.length

  const renderTable = (n: number) => {
    const ngrams = getNgrams(words, n)
    const sorted = [...ngrams.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15)
    if (!sorted.length) return null
    return (
      <div>
        <h3 className="text-sm font-bold text-gray-700 mb-2">{n}-Word Phrases</h3>
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-100"><th className="text-left p-2 rounded-tl-lg">Phrase</th><th className="p-2 text-right">Count</th><th className="p-2 text-right rounded-tr-lg">Density</th></tr></thead>
          <tbody>
            {sorted.map(([phrase, count]) => (
              <tr key={phrase} className="border-b border-gray-100">
                <td className="p-2">{phrase}</td>
                <td className="p-2 text-right">{count}</td>
                <td className="p-2 text-right">{((count / wc) * 100).toFixed(2)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <ToolLayout title="Keyword Density Checker" description="Analyze 1-word, 2-word, and 3-word phrase density in your text.">
      <Textarea value={text} onChange={setText} placeholder="Paste your content to analyze keyword density..." rows={6} />
      {wc > 0 && (
        <div className="mt-4 text-sm text-gray-500">Total words: <strong>{wc}</strong></div>
      )}
      <div className="grid md:grid-cols-3 gap-6 mt-6">
        {[1, 2, 3].map(n => <div key={n}>{renderTable(n)}</div>)}
      </div>
    </ToolLayout>
  )
}
