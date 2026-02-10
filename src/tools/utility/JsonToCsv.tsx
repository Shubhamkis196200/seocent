import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function JsonToCsv() {
  const [json, setJson] = useState('')
  const [error, setError] = useState('')

  const convert = () => {
    if (!json.trim()) return ''
    try {
      const data = JSON.parse(json)
      if (!Array.isArray(data) || data.length === 0) { setError('Input must be a JSON array of objects'); return '' }
      setError('')
      const headers = Object.keys(data[0])
      const rows = data.map((row: any) => headers.map(h => `"${String(row[h] ?? '').replace(/"/g, '""')}"`).join(','))
      return [headers.join(','), ...rows].join('\n')
    } catch (e: any) { setError(e.message); return '' }
  }

  return (
    <ToolLayout title="JSON to CSV Converter" description="Convert JSON array data to CSV format.">
      <Textarea value={json} onChange={v => { setJson(v); setError('') }} placeholder='[{"name":"John","email":"john@example.com"},{"name":"Jane","email":"jane@example.com"}]' rows={6} />
      {error && <div className="mt-2 text-sm text-red-600">❌ {error}</div>}
      <ResultBox label="CSV Output" value={convert()} />
    </ToolLayout>
  )
}
