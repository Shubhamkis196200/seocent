import { useState } from 'react'
import { ToolLayout } from '../../components/ToolUI'


export default function TimestampConverter() {
  const [unix, setUnix] = useState(Math.floor(Date.now() / 1000).toString())
  const [human, setHuman] = useState(new Date().toISOString().slice(0, 19))

  const unixToHuman = () => { try { setHuman(new Date(+unix * 1000).toISOString().slice(0, 19)) } catch {} }
  const humanToUnix = () => { try { setUnix(Math.floor(new Date(human).getTime() / 1000).toString()) } catch {} }

  const now = Math.floor(Date.now() / 1000)

  return (
    <ToolLayout title="Timestamp Converter" description="Convert between Unix timestamps and human-readable dates.">
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6 text-center">
        <div className="text-sm text-gray-500">Current Unix Timestamp</div>
        <div className="text-2xl font-bold text-blue-600 font-mono">{now}</div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Unix Timestamp</label>
          <div className="flex gap-2">
            <input value={unix} onChange={e => setUnix(e.target.value)} className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm font-mono" />
            <button onClick={unixToHuman} className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm">→</button>
          </div>
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Human Readable</label>
          <div className="flex gap-2">
            <input type="datetime-local" value={human} onChange={e => setHuman(e.target.value)} className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
            <button onClick={humanToUnix} className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm">→</button>
          </div>
        </div>
      </div>
    </ToolLayout>
  )
}
