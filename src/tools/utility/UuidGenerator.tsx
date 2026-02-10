import { useState } from 'react'
import { ToolLayout, ResultBox } from '../../components/ToolUI'

export default function UuidGenerator() {
  const [uuids, setUuids] = useState<string[]>([])
  const [count, setCount] = useState(1)

  const generate = () => {
    const result = Array.from({ length: count }, () => crypto.randomUUID())
    setUuids(result)
  }

  return (
    <ToolLayout title="UUID Generator" description="Generate UUID v4 identifiers.">
      <div className="flex gap-3 items-end mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Count</label>
          <input type="number" min={1} max={50} value={count} onChange={e => setCount(+e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 w-24 text-sm" />
        </div>
        <button onClick={generate} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">Generate</button>
      </div>
      {uuids.length > 0 && <ResultBox label={`UUID${uuids.length > 1 ? 's' : ''}`} value={uuids.join('\n')} />}
    </ToolLayout>
  )
}
