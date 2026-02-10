import { useState } from 'react'
import { ToolLayout, CopyButton } from '../../components/ToolUI'

const fields = ['minute', 'hour', 'day', 'month', 'weekday'] as const
const options: Record<string, string[]> = {
  minute: ['*', '0', '15', '30', '*/5', '*/10', '*/15'],
  hour: ['*', '0', '1', '6', '12', '*/2', '*/6'],
  day: ['*', '1', '15', '*/2'],
  month: ['*', '1', '6', '*/3'],
  weekday: ['*', '0', '1', '1-5', '6,0'],
}
const labels: Record<string, string> = { minute: 'Minute', hour: 'Hour', day: 'Day of Month', month: 'Month', weekday: 'Day of Week' }

function describe(parts: string[]) {
  const [min, hr, d, m, wd] = parts
  let s = 'Runs '
  if (min === '*' && hr === '*') s += 'every minute'
  else if (min.startsWith('*/')) s += `every ${min.slice(2)} minutes`
  else if (hr === '*') s += `at minute ${min} of every hour`
  else s += `at ${hr.padStart(2, '0')}:${min.padStart(2, '0')}`
  if (d !== '*') s += `, on day ${d}`
  if (m !== '*') s += ` of month ${m}`
  if (wd === '1-5') s += ', weekdays only'
  else if (wd === '6,0') s += ', weekends only'
  else if (wd !== '*') s += `, on weekday ${wd}`
  return s
}

export default function CronExpressionBuilder() {
  const [parts, setParts] = useState(['0', '*', '*', '*', '*'])

  const update = (i: number, v: string) => { const p = [...parts]; p[i] = v; setParts(p) }
  const expr = parts.join(' ')

  return (
    <ToolLayout title="Cron Expression Builder" description="Visual cron schedule builder.">
      <div className="grid grid-cols-5 gap-3 mb-4">
        {fields.map((f, i) => (
          <div key={f}>
            <label className="block text-xs font-medium text-gray-700 mb-1">{labels[f]}</label>
            <select value={parts[i]} onChange={e => update(i, e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-2 text-sm">
              {options[f].map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
        ))}
      </div>
      <div className="bg-gray-900 text-green-400 rounded-xl p-6 text-center font-mono text-2xl mb-4">{expr}</div>
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center justify-between">
        <span className="text-sm text-gray-700">{describe(parts)}</span>
        <CopyButton text={expr} />
      </div>
    </ToolLayout>
  )
}
