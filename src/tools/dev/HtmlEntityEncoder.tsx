import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function HtmlEntityEncoder() {
  const [input, setInput] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')

  const encode = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c))
  const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))

  return (
    <ToolLayout title="HTML Entity Encoder/Decoder" description="Encode and decode HTML entities.">
      <div className="flex gap-2 mb-3">
        <button onClick={() => setMode('encode')} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${mode === 'encode' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Encode</button>
        <button onClick={() => setMode('decode')} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${mode === 'decode' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Decode</button>
      </div>
      <Textarea value={input} onChange={setInput} placeholder={mode === 'encode' ? 'Enter text with <html> & "special" chars...' : 'Enter &lt;encoded&gt; text...'} />
      <ResultBox label={mode === 'encode' ? 'Encoded' : 'Decoded'} value={mode === 'encode' ? encode(input) : decode(input)} />
    </ToolLayout>
  )
}
