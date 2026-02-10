import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function UrlEncoder() {
  const [input, setInput] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')

  return (
    <ToolLayout title="URL Encoder/Decoder" description="Encode and decode URL strings.">
      <div className="flex gap-2 mb-3">
        <button onClick={() => setMode('encode')} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${mode === 'encode' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Encode</button>
        <button onClick={() => setMode('decode')} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${mode === 'decode' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Decode</button>
      </div>
      <Textarea value={input} onChange={setInput} placeholder={mode === 'encode' ? 'Enter URL or text to encode...' : 'Enter encoded URL to decode...'} />
      <ResultBox label={mode === 'encode' ? 'Encoded' : 'Decoded'} value={(() => { try { return mode === 'encode' ? encodeURIComponent(input) : decodeURIComponent(input) } catch { return 'Invalid input' } })()} />
    </ToolLayout>
  )
}
