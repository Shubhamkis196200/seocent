import { useState } from 'react'
import { ToolLayout, Textarea } from '../../components/ToolUI'

export default function DiffChecker() {
  const [left, setLeft] = useState('')
  const [right, setRight] = useState('')

  const leftLines = left.split('\n')
  const rightLines = right.split('\n')
  const maxLen = Math.max(leftLines.length, rightLines.length)

  return (
    <ToolLayout title="Diff Checker" description="Compare two texts and see highlighted differences.">
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Original</label>
          <Textarea value={left} onChange={setLeft} placeholder="Paste original text..." rows={8} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Modified</label>
          <Textarea value={right} onChange={setRight} placeholder="Paste modified text..." rows={8} />
        </div>
      </div>
      {(left || right) && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
          <h3 className="text-sm font-bold text-gray-700 mb-3">Differences:</h3>
          <div className="space-y-0.5 font-mono text-sm">
            {Array.from({ length: maxLen }, (_, i) => {
              const l = leftLines[i] || ''
              const r = rightLines[i] || ''
              if (l === r) return <div key={i} className="text-gray-500 px-2 py-0.5">  {l}</div>
              return (
                <div key={i}>
                  {l && <div className="bg-red-100 text-red-800 px-2 py-0.5 rounded">- {l}</div>}
                  {r && <div className="bg-green-100 text-green-800 px-2 py-0.5 rounded">+ {r}</div>}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </ToolLayout>
  )
}
