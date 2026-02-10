import { useState, useMemo } from 'react'
import { ToolLayout, Textarea, StatCard } from '../../components/ToolUI'

export default function ReadabilityChecker() {
  const [text, setText] = useState('')

  const scores = useMemo(() => {
    const t = text.trim()
    if (!t) return null
    const words = t.split(/\s+/).filter(Boolean)
    const sentences = t.split(/[.!?]+/).filter(s => s.trim().length > 0)
    const wc = words.length
    const sc = Math.max(sentences.length, 1)
    const syllableCount = (w: string) => {
      const s = w.toLowerCase().replace(/[^a-z]/g, '')
      if (!s) return 1
      let c = s.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '').match(/[aeiouy]{1,2}/g)
      return c ? c.length : 1
    }
    const totalSyllables = words.reduce((sum, w) => sum + syllableCount(w), 0)
    const complexWords = words.filter(w => syllableCount(w) >= 3).length
    const avgCharsPerWord = words.reduce((s, w) => s + w.replace(/[^a-z]/gi, '').length, 0) / wc

    const fleschKincaid = 206.835 - 1.015 * (wc / sc) - 84.6 * (totalSyllables / wc)
    const gunningFog = 0.4 * ((wc / sc) + 100 * (complexWords / wc))
    const colemanLiau = 0.0588 * (avgCharsPerWord * 100) - 0.296 * (sc / wc * 100) - 15.8
    const ari = 4.71 * (t.replace(/\s/g, '').length / wc) + 0.5 * (wc / sc) - 21.43

    const gradeLevel = (score: number) => {
      if (score >= 90) return '5th Grade (Very Easy)'
      if (score >= 80) return '6th Grade (Easy)'
      if (score >= 70) return '7th Grade (Fairly Easy)'
      if (score >= 60) return '8th-9th Grade (Standard)'
      if (score >= 50) return '10th-12th Grade (Fairly Difficult)'
      if (score >= 30) return 'College (Difficult)'
      return 'College Graduate (Very Difficult)'
    }

    return { fleschKincaid: Math.max(0, Math.min(100, fleschKincaid)), gunningFog, colemanLiau, ari, gradeLevel: gradeLevel(fleschKincaid), wc, sc, totalSyllables, complexWords }
  }, [text])

  return (
    <ToolLayout
      title="Readability Checker"
      description="Analyze text readability with Flesch-Kincaid, Gunning Fog, Coleman-Liau, and Automated Readability Index (ARI) scores."
      faqItems={[
        { q: 'What is a good Flesch-Kincaid score?', a: 'A score of 60-70 is considered standard, suitable for most web content. Scores above 70 are easier to read.' },
        { q: 'What is the Gunning Fog Index?', a: 'It estimates years of education needed to understand text on first reading. A score of 7-8 is ideal for most audiences.' },
      ]}
    >
      <Textarea value={text} onChange={setText} placeholder="Paste your article or content here to check readability..." rows={10} />
      {scores && (
        <>
          <div className={`text-center p-6 rounded-xl border-2 ${scores.fleschKincaid >= 60 ? 'border-green-300 bg-green-50' : scores.fleschKincaid >= 40 ? 'border-yellow-300 bg-yellow-50' : 'border-red-300 bg-red-50'}`}>
            <div className="text-4xl font-bold text-gray-900">{scores.fleschKincaid.toFixed(1)}</div>
            <div className="text-sm text-gray-600 mt-1">Flesch Reading Ease</div>
            <div className="text-sm font-medium mt-2">{scores.gradeLevel}</div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard label="Flesch-Kincaid" value={scores.fleschKincaid.toFixed(1)} />
            <StatCard label="Gunning Fog" value={scores.gunningFog.toFixed(1)} />
            <StatCard label="Coleman-Liau" value={scores.colemanLiau.toFixed(1)} />
            <StatCard label="ARI" value={scores.ari.toFixed(1)} />
            <StatCard label="Words" value={scores.wc} />
            <StatCard label="Sentences" value={scores.sc} />
            <StatCard label="Syllables" value={scores.totalSyllables} />
            <StatCard label="Complex Words" value={scores.complexWords} />
          </div>
        </>
      )}
    </ToolLayout>
  )
}
