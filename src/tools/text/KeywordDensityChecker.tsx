import { useState, useMemo } from 'react'
import { ToolLayout, Textarea } from '../../components/ToolUI'

export default function KeywordDensityChecker() {
  const [text, setText] = useState('')

  const analysis = useMemo(() => {
    const t = text.trim().toLowerCase()
    if (!t) return { single: [], double: [], triple: [], wordCount: 0 }
    const words = t.replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean)
    const stopWords = new Set(['the','a','an','is','it','to','in','on','of','and','or','for','with','as','at','by','this','that','from','be','are','was','were','been','has','have','had','do','does','did','will','would','can','could','may','might','shall','should','not','no','but','if','so','than','too','very','just','about','also'])

    const count = (ngrams: string[]) => {
      const map: Record<string, number> = {}
      ngrams.forEach(n => { map[n] = (map[n] || 0) + 1 })
      return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 15).map(([phrase, c]) => ({ phrase, count: c, density: ((c / words.length) * 100).toFixed(2) }))
    }

    const filtered = words.filter(w => !stopWords.has(w) && w.length > 1)
    const single = count(filtered)
    const double = count(words.slice(0, -1).map((w, i) => `${w} ${words[i + 1]}`).filter(p => !p.split(' ').every(w => stopWords.has(w))))
    const triple = count(words.slice(0, -2).map((w, i) => `${w} ${words[i + 1]} ${words[i + 2]}`).filter(p => !p.split(' ').every(w => stopWords.has(w))))

    return { single, double, triple, wordCount: words.length }
  }, [text])

  const Table = ({ items, title }: { items: typeof analysis.single; title: string }) => (
    <div>
      <h3 className="text-sm font-semibold text-gray-700 mb-2">{title}</h3>
      {items.length === 0 ? <p className="text-xs text-gray-400">No data yet</p> : (
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50"><tr><th className="text-left px-3 py-2 text-gray-600">Keyword</th><th className="text-right px-3 py-2 text-gray-600">Count</th><th className="text-right px-3 py-2 text-gray-600">Density</th></tr></thead>
            <tbody>{items.map((r, i) => (
              <tr key={i} className="border-t border-gray-100"><td className="px-3 py-2 font-mono">{r.phrase}</td><td className="px-3 py-2 text-right">{r.count}</td><td className="px-3 py-2 text-right">{r.density}%</td></tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  )

  return (
    <ToolLayout
      title="Keyword Density Checker"
      description="Analyze keyword density for 1-word, 2-word, and 3-word phrases. Optimize your content for SEO without over-stuffing."
      faqItems={[
        { q: 'What is ideal keyword density?', a: 'Most SEO experts recommend 1-3% for your primary keyword. Above 3% may be flagged as keyword stuffing.' },
        { q: 'Are stop words excluded?', a: 'Common stop words (the, a, is, etc.) are excluded from single-word analysis but included in phrase context.' },
      ]}
    >
      <Textarea value={text} onChange={setText} placeholder="Paste your content to analyze keyword density..." rows={8} />
      {analysis.wordCount > 0 && <p className="text-sm text-gray-500">Total words: <strong>{analysis.wordCount}</strong></p>}
      <div className="grid md:grid-cols-3 gap-6">
        <Table items={analysis.single} title="Single Words" />
        <Table items={analysis.double} title="Two-Word Phrases" />
        <Table items={analysis.triple} title="Three-Word Phrases" />
      </div>
    </ToolLayout>
  )
}
