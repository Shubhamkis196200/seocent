import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox, ToggleButton } from '../../components/ToolUI'

export default function HtmlEntityEncoder() {
  const [input, setInput] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')

  const encode = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  const decode = (s: string) => {
    const el = document.createElement('textarea')
    el.innerHTML = s
    return el.value
  }

  const result = mode === 'encode' ? encode(input) : decode(input)

  return (
    <ToolLayout title="HTML Entity Encoder/Decoder" description="Encode special characters to HTML entities or decode them back. Essential for safely displaying HTML in web pages."
      faqItems={[
        { q: 'Why encode HTML entities?', a: 'To prevent XSS attacks and ensure special characters like <, >, & display correctly in HTML.' },
        { q: 'What characters need encoding?', a: 'At minimum: & (&amp;), < (&lt;), > (&gt;), " (&quot;), and \' (&#39;).' },
      ]}
    >
      <div className="flex gap-2">
        <ToggleButton active={mode === 'encode'} onClick={() => setMode('encode')}>Encode</ToggleButton>
        <ToggleButton active={mode === 'decode'} onClick={() => setMode('decode')}>Decode</ToggleButton>
      </div>
      <Textarea value={input} onChange={setInput} placeholder={mode === 'encode' ? '<p>Hello & "World"</p>' : '&lt;p&gt;Hello&lt;/p&gt;'} rows={6} label="Input" />
      <ResultBox label={mode === 'encode' ? 'Encoded' : 'Decoded'} value={result} />
    </ToolLayout>
  )
}
