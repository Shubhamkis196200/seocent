import { useState } from 'react'
import { ToolLayout, Textarea } from '../../components/ToolUI'

function syllables(word: string): number {
  word = word.toLowerCase().replace(/[^a-z]/g, '')
  if (word.length <= 3) return 1
  word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '')
  word = word.replace(/^y/, '')
  const m = word.match(/[aeiouy]{1,2}/g)
  return m ? m.length : 1
}

export default function ReadabilityChecker() {
  const [text, setText] = useState('')

  const words = text.trim() ? text.trim().split(/\s+/) : []
  const wc = words.length
  const sentences = text.trim() ? (text.match(/[.!?]+/g) || []).length || 1 : 0
  const totalSyl = words.reduce((a, w) => a + syllables(w), 0)
  const complexWords = words.filter(w => syllables(w) >= 3).length
  const chars = words.join('').length

  const fk = wc && sentences ? 206.835 - 1.015 * (wc / sentences) - 84.6 * (totalSyl / wc) : 0
  const fog = wc && sentences ? 0.4 * ((wc / sentences) + 100 * (complexWords / wc)) : 0
  const cl = wc ? 0.0588 * (chars / wc * 100) - 0.296 * (sentences / wc * 100) - 15.8 : 0
  const ari = wc && sentences ? 4.71 * (chars / wc) + 0.5 * (wc / sentences) - 21.43 : 0

  const scores = [
    { name: 'Flesch-Kincaid', value: fk.toFixed(1), desc: fk > 60 ? 'Easy to read' : fk > 30 ? 'Moderate' : 'Difficult' },
    { name: 'Gunning Fog', value: fog.toFixed(1), desc: `Grade level ${Math.round(fog)}` },
    { name: 'Coleman-Liau', value: cl.toFixed(1), desc: `Grade level ${Math.round(cl)}` },
    { name: 'ARI', value: ari.toFixed(1), desc: `Grade level ${Math.round(ari)}` },
  ]

  return (
    <ToolLayout title="Readability Checker" description="Calculate Flesch-Kincaid, Gunning Fog, Coleman-Liau, and ARI readability scores.">
      <Textarea value={text} onChange={setText} placeholder="Paste your text here to analyze readability..." rows={8} />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {scores.map(s => (
          <div key={s.name} className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{wc ? s.value : '—'}</div>
            <div className="text-xs font-medium text-gray-700 mt-1">{s.name}</div>
            <div className="text-xs text-gray-500">{wc ? s.desc : 'Enter text'}</div>
          </div>
        ))}
      </div>
    </ToolLayout>
  )
}
