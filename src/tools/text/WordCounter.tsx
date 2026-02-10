import { useState, useMemo } from 'react'
import { ToolLayout, Textarea, StatCard } from '../../components/ToolUI'

export default function WordCounter() {
  const [text, setText] = useState('')

  const stats = useMemo(() => {
    const trimmed = text.trim()
    if (!trimmed) return { words: 0, chars: text.length, charsNoSpace: 0, sentences: 0, paragraphs: 0, readingTime: '0 sec', speakingTime: '0 sec', syllables: 0 }
    const words = trimmed.split(/\s+/).filter(Boolean)
    const sentences = trimmed.split(/[.!?]+/).filter(s => s.trim().length > 0)
    const paragraphs = trimmed.split(/\n\s*\n/).filter(p => p.trim().length > 0)
    const syllableCount = words.reduce((sum, w) => {
      const s = w.toLowerCase().replace(/[^a-z]/g, '')
      if (!s) return sum
      let count = s.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '').match(/[aeiouy]{1,2}/g)
      return sum + (count ? count.length : 1)
    }, 0)
    const wpm = words.length
    const readMin = Math.ceil(wpm / 225)
    const speakMin = Math.ceil(wpm / 150)
    return {
      words: wpm,
      chars: text.length,
      charsNoSpace: text.replace(/\s/g, '').length,
      sentences: sentences.length,
      paragraphs: paragraphs.length,
      readingTime: readMin < 1 ? `${Math.ceil(wpm / 225 * 60)} sec` : `${readMin} min`,
      speakingTime: speakMin < 1 ? `${Math.ceil(wpm / 150 * 60)} sec` : `${speakMin} min`,
      syllables: syllableCount
    }
  }, [text])

  return (
    <ToolLayout
      title="Word Counter"
      description="Count words, characters, sentences, paragraphs, and estimate reading & speaking time. Paste or type your text below."
      faqItems={[
        { q: 'How are words counted?', a: 'Words are counted by splitting text on whitespace. Hyphenated words count as one word.' },
        { q: 'How is reading time calculated?', a: 'Reading time is estimated at 225 words per minute, the average adult reading speed.' },
        { q: 'How is speaking time calculated?', a: 'Speaking time is estimated at 150 words per minute, the average speaking pace.' },
      ]}
    >
      <Textarea value={text} onChange={setText} placeholder="Type or paste your text here to count words, characters, and more..." rows={10} />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="Words" value={stats.words} />
        <StatCard label="Characters" value={stats.chars} />
        <StatCard label="No Spaces" value={stats.charsNoSpace} />
        <StatCard label="Sentences" value={stats.sentences} />
        <StatCard label="Paragraphs" value={stats.paragraphs} />
        <StatCard label="Syllables" value={stats.syllables} />
        <StatCard label="Reading Time" value={stats.readingTime} />
        <StatCard label="Speaking Time" value={stats.speakingTime} />
      </div>
    </ToolLayout>
  )
}
