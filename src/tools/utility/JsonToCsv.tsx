import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function JsonToCsv() {
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  const convert = () => {
    if (!input.trim()) return ''
    try {
      const data = JSON.parse(input)
      if (!Array.isArray(data) || data.length === 0) { setError('Input must be an array of objects'); return '' }
      const headers = Object.keys(data[0])
      const csvRows = [headers.join(',')]
      data.forEach((row: any) => {
        csvRows.push(headers.map(h => {
          const val = String(row[h] ?? '')
          return val.includes(',') || val.includes('"') || val.includes('\n') ? `"${val.replace(/"/g, '""')}"` : val
        }).join(','))
      })
      setError('')
      return csvRows.join('\n')
    } catch (e: any) {
      setError(e.message)
      return ''
    }
  }

  return (
    <ToolLayout title="JSON to CSV Converter" description="Convert JSON arrays to CSV format. Keys become column headers, values become rows."
      faqItems={[
        { q: 'What JSON format is required?', a: 'An array of objects: [{...}, {...}]. The keys of the first object become CSV column headers.' },
        { q: 'Are nested objects supported?', a: 'Nested objects are converted to strings. For best results, use flat JSON objects.' },
      ]}
    >
      <Textarea value={input} onChange={v => { setInput(v); setError('') }} placeholder='[{"name":"John","email":"john@example.com"},{"name":"Jane","email":"jane@example.com"}]' rows={8} label="JSON Array" />
      {error && <div className="text-sm text-red-600">❌ {error}</div>}
      <ResultBox label="CSV Output" value={convert()} />
    </ToolLayout>
  )
}
