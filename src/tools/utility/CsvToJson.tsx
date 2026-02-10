import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function CsvToJson() {
  const [csv, setCsv] = useState('')

  const convert = () => {
    if (!csv.trim()) return ''
    const lines = csv.trim().split('\n')
    const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''))
    const data = lines.slice(1).map(line => {
      const vals = line.split(',').map(v => v.trim().replace(/^"|"$/g, ''))
      return headers.reduce((obj, h, i) => ({ ...obj, [h]: vals[i] || '' }), {})
    })
    return JSON.stringify(data, null, 2)
  }

  return (
    <ToolLayout title="CSV to JSON Converter" description="Convert CSV data to JSON format.">
      <Textarea value={csv} onChange={setCsv} placeholder="name,email,age&#10;John,john@example.com,30&#10;Jane,jane@example.com,25" rows={6} />
      <ResultBox label="JSON Output" value={convert()} />
    </ToolLayout>
  )
}
