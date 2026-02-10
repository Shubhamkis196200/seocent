import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox, ToggleButton } from '../../components/ToolUI'

export default function UrlEncoder() {
  const [input, setInput] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')

  const result = (() => {
    try {
      return mode === 'encode' ? encodeURIComponent(input) : decodeURIComponent(input)
    } catch { return 'Invalid input' }
  })()

  return (
    <ToolLayout title="URL Encoder/Decoder" description="Encode special characters for URLs or decode percent-encoded strings. Handles UTF-8 characters properly."
      faqItems={[
        { q: 'Why encode URLs?', a: 'URLs can only contain certain characters. Special characters and spaces must be encoded (e.g., space → %20).' },
        { q: 'What is percent encoding?', a: 'It replaces unsafe characters with a % followed by two hex digits representing the character\'s ASCII value.' },
      ]}
    >
      <div className="flex gap-2">
        <ToggleButton active={mode === 'encode'} onClick={() => setMode('encode')}>Encode</ToggleButton>
        <ToggleButton active={mode === 'decode'} onClick={() => setMode('decode')}>Decode</ToggleButton>
      </div>
      <Textarea value={input} onChange={setInput} placeholder={mode === 'encode' ? 'Hello World & Foo=Bar' : 'Hello%20World%20%26%20Foo%3DBar'} rows={4} label="Input" />
      <ResultBox label={mode === 'encode' ? 'URL Encoded' : 'Decoded'} value={result} />
    </ToolLayout>
  )
}
