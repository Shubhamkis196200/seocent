import { useState } from 'react'
import { ToolLayout, CopyButton } from '../../components/ToolUI'

export default function BoxShadowGenerator() {
  const [x, setX] = useState(4)
  const [y, setY] = useState(4)
  const [blur, setBlur] = useState(10)
  const [spread, setSpread] = useState(0)
  const [color, setColor] = useState('#00000033')
  const [inset, setInset] = useState(false)

  const shadow = `${inset ? 'inset ' : ''}${x}px ${y}px ${blur}px ${spread}px ${color}`
  const css = `box-shadow: ${shadow};`

  return (
    <ToolLayout title="Box Shadow Generator" description="Visual shadow builder with CSS output.">
      <div className="flex items-center justify-center p-12 bg-gray-100 rounded-xl mb-6">
        <div className="w-48 h-32 bg-white rounded-xl" style={{ boxShadow: shadow }} />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
        {[['X Offset', x, setX, -50, 50], ['Y Offset', y, setY, -50, 50], ['Blur', blur, setBlur, 0, 100], ['Spread', spread, setSpread, -50, 50]].map(([label, val, set, min, max]) => (
          <div key={label as string}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label as string}: {val as number}px</label>
            <input type="range" min={min as number} max={max as number} value={val as number} onChange={e => (set as any)(+e.target.value)} className="w-full" />
          </div>
        ))}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
          <input type="color" value={color.slice(0, 7)} onChange={e => setColor(e.target.value + '33')} className="w-full h-10 rounded-lg cursor-pointer" />
        </div>
        <div className="flex items-end">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={inset} onChange={e => setInset(e.target.checked)} /> Inset</label>
        </div>
      </div>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-between">
        <code className="text-sm font-mono">{css}</code>
        <CopyButton text={css} />
      </div>
    </ToolLayout>
  )
}
