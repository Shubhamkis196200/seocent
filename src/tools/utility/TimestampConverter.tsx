import { useState } from 'react'
import { ToolLayout, StatCard, ResultBox } from '../../components/ToolUI'

export default function TimestampConverter() {
  const [ts, setTs] = useState(Math.floor(Date.now() / 1000).toString())
  const [dateStr, setDateStr] = useState('')

  const num = parseInt(ts)
  const isMs = ts.length > 12
  const date = !isNaN(num) ? new Date(isMs ? num : num * 1000) : null
  const valid = date && !isNaN(date.getTime())

  const fromDate = dateStr ? Math.floor(new Date(dateStr).getTime() / 1000) : null

  return (
    <ToolLayout title="Unix Timestamp Converter" description="Convert between Unix timestamps and human-readable dates. Supports seconds and milliseconds."
      faqItems={[
        { q: 'What is a Unix timestamp?', a: 'The number of seconds that have elapsed since January 1, 1970 (midnight UTC), also known as the Unix epoch.' },
        { q: 'Seconds vs milliseconds?', a: 'Unix timestamps are in seconds (10 digits). JavaScript uses milliseconds (13 digits). This tool detects both.' },
      ]}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Unix Timestamp → Date</label>
          <div className="flex gap-3">
            <input type="text" value={ts} onChange={e => setTs(e.target.value)} placeholder="1700000000" className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm font-mono" />
            <button onClick={() => setTs(Math.floor(Date.now() / 1000).toString())} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">Now</button>
          </div>
        </div>
        {valid && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <StatCard label="UTC" value={date.toUTCString()} />
            <StatCard label="Local" value={date.toLocaleString()} />
            <StatCard label="ISO 8601" value={date.toISOString()} />
          </div>
        )}
        <div className="border-t border-gray-200 pt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Date → Timestamp</label>
          <input type="datetime-local" value={dateStr} onChange={e => setDateStr(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
          {fromDate && !isNaN(fromDate) && (
            <ResultBox label="Unix Timestamp" value={fromDate.toString()} />
          )}
        </div>
      </div>
    </ToolLayout>
  )
}
