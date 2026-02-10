import { useState } from 'react'
import { ToolLayout, ResultBox } from '../../components/ToolUI'

export default function UuidGenerator() {
  const [uuids, setUuids] = useState<string[]>([crypto.randomUUID()])
  const [count, setCount] = useState(1)

  const generate = () => {
    setUuids(Array.from({ length: count }, () => crypto.randomUUID()))
  }

  return (
    <ToolLayout title="UUID Generator" description="Generate random UUID v4 identifiers. Create unique IDs for databases, APIs, and applications."
      faqItems={[
        { q: 'What is UUID?', a: 'UUID (Universally Unique Identifier) is a 128-bit number used to identify information. Version 4 UUIDs are randomly generated.' },
        { q: 'How unique are UUIDs?', a: 'The probability of a collision is astronomically low — about 1 in 2^122 (5.3 × 10^36).' },
      ]}
    >
      <div className="flex items-end gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Count</label>
          <input type="number" min={1} max={100} value={count} onChange={e => setCount(Math.min(100, parseInt(e.target.value) || 1))} className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
        </div>
        <button onClick={generate} className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">Generate</button>
      </div>
      <ResultBox label={`UUID${uuids.length > 1 ? 's' : ''} (v4)`} value={uuids.join('\n')} />
    </ToolLayout>
  )
}
