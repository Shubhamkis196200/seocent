import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function CsvToJson() {
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  const convert = () => {
    if (!input.trim()) return ''
    try {
      const lines = input.trim().split('\n')
      const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''))
      const data = lines.slice(1).map(line => {
        const values = line.split(',').map(v => v.trim().replace(/^"|"$/g, ''))
        const obj: Record<string, string> = {}
        headers.forEach((h, i) => { obj[h] = values[i] || '' })
        return obj
      })
      setError('')
      return JSON.stringify(data, null, 2)
    } catch (e: any) {
      setError(e.message)
      return ''
    }
  }

  return (
    <ToolLayout title="CSV to JSON Converter" description="Convert CSV data to JSON format. Supports headers as keys and handles quoted values."
      faqItems={[
        { q: 'How does conversion work?', a: 'The first row is used as JSON keys. Each subsequent row becomes a JSON object with those keys.' },
        { q: 'Are quoted values supported?', a: 'Basic quoted values (double quotes) are handled. For complex CSV with embedded commas, consider a dedicated parser.' },
      ]}
    >
      <Textarea value={input} onChange={v => { setInput(v); setError('') }} placeholder="name,email,age&#10;John,john@example.com,30&#10;Jane,jane@example.com,25" rows={8} label="CSV Data" />
      {error && <div className="text-sm text-red-600">❌ {error}</div>}
      <ResultBox label="JSON Output" value={convert()} language="json" />
    </ToolLayout>
  )
}
