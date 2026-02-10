import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox, ToggleButton } from '../../components/ToolUI'

export default function Base64Encoder() {
  const [input, setInput] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')

  const result = (() => {
    try {
      return mode === 'encode' ? btoa(unescape(encodeURIComponent(input))) : decodeURIComponent(escape(atob(input)))
    } catch { return 'Invalid input — check your Base64 string' }
  })()

  return (
    <ToolLayout title="Base64 Encoder/Decoder" description="Convert text to Base64 encoding or decode Base64 strings back to readable text. Supports UTF-8."
      faqItems={[
        { q: 'What is Base64?', a: 'Base64 is a binary-to-text encoding that represents binary data in ASCII. Commonly used for embedding data in HTML/CSS/JSON.' },
        { q: 'Is Base64 encryption?', a: 'No! Base64 is encoding, not encryption. It provides no security — anyone can decode it.' },
      ]}
    >
      <div className="flex gap-2">
        <ToggleButton active={mode === 'encode'} onClick={() => setMode('encode')}>Encode</ToggleButton>
        <ToggleButton active={mode === 'decode'} onClick={() => setMode('decode')}>Decode</ToggleButton>
      </div>
      <Textarea value={input} onChange={setInput} placeholder={mode === 'encode' ? 'Hello, World!' : 'SGVsbG8sIFdvcmxkIQ=='} rows={6} label="Input" />
      <ResultBox label={mode === 'encode' ? 'Base64 Encoded' : 'Decoded Text'} value={result} />
    </ToolLayout>
  )
}
