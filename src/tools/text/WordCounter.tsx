import { useState } from 'react'
import { ToolLayout, Textarea } from '../../components/ToolUI'

export default function WordCounter() {
  const [text, setText] = useState('')
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  const chars = text.length
  const charsNoSpace = text.replace(/\s/g, '').length
  const sentences = text.trim() ? (text.match(/[.!?]+/g) || []).length || (text.trim() ? 1 : 0) : 0
  const paragraphs = text.trim() ? text.split(/\n\s*\n/).filter(p => p.trim()).length : 0
  const readingTime = Math.ceil(words / 200)
  const speakingTime = Math.ceil(words / 130)

  return (
    <ToolLayout title="Word Counter" description="Count words, characters, sentences, paragraphs, reading time & speaking time.">
      <Textarea value={text} onChange={setText} placeholder="Paste or type your text here..." rows={8} />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {[
          ['Words', words], ['Characters', chars], ['Characters (no spaces)', charsNoSpace],
          ['Sentences', sentences], ['Paragraphs', paragraphs || (text.trim() ? 1 : 0)],
          ['Reading Time', `${readingTime} min`], ['Speaking Time', `${speakingTime} min`],
        ].map(([label, val]) => (
          <div key={label as string} className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{val}</div>
            <div className="text-xs text-gray-500 mt-1">{label}</div>
          </div>
        ))}
      </div>
    </ToolLayout>
  )
}
