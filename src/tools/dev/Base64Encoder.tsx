import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function Base64Encoder() {
  const [input, setInput] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')

  const result = (() => {
    try {
      return mode === 'encode' ? btoa(unescape(encodeURIComponent(input))) : decodeURIComponent(escape(atob(input)))
    } catch { return 'Invalid input' }
  })()

  return (
    <ToolLayout title="Base64 Encoder/Decoder" description="Convert text to and from Base64 encoding.">
      <div className="flex gap-2 mb-3">
        <button onClick={() => setMode('encode')} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${mode === 'encode' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Encode</button>
        <button onClick={() => setMode('decode')} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${mode === 'decode' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Decode</button>
      </div>
      <Textarea value={input} onChange={setInput} placeholder={mode === 'encode' ? 'Enter text to encode...' : 'Enter Base64 to decode...'} />
      <ResultBox label={mode === 'encode' ? 'Base64 Encoded' : 'Decoded Text'} value={result} />
    </ToolLayout>
  )
}
