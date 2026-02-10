import { useState } from 'react'
import { ToolLayout, CopyButton } from '../../components/ToolUI'

export default function GridGenerator() {
  const [cols, setCols] = useState(3)
  const [rows, setRows] = useState(2)
  const [gap, setGap] = useState(8)

  const css = `display: grid;\ngrid-template-columns: repeat(${cols}, 1fr);\ngrid-template-rows: repeat(${rows}, 1fr);\ngap: ${gap}px;`

  return (
    <ToolLayout title="CSS Grid Generator" description="Visual CSS grid builder with code output.">
      <div className="p-6 bg-gray-100 rounded-xl mb-6" style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)`, gap }}>
        {Array.from({ length: cols * rows }, (_, i) => (
          <div key={i} className="bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm h-16">{i + 1}</div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Columns: {cols}</label>
          <input type="range" min={1} max={8} value={cols} onChange={e => setCols(+e.target.value)} className="w-full" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Rows: {rows}</label>
          <input type="range" min={1} max={6} value={rows} onChange={e => setRows(+e.target.value)} className="w-full" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Gap: {gap}px</label>
          <input type="range" min={0} max={32} value={gap} onChange={e => setGap(+e.target.value)} className="w-full" /></div>
      </div>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <div className="flex items-center justify-between mb-2"><span className="text-sm font-medium text-gray-700">CSS Code</span><CopyButton text={css} /></div>
        <pre className="text-sm font-mono text-gray-800">{css}</pre>
      </div>
    </ToolLayout>
  )
}
