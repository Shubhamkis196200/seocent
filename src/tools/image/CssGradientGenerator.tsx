import { useState } from 'react'
import { ToolLayout } from '../../components/ToolUI'
import { CopyButton } from '../../components/ToolUI'

export default function CssGradientGenerator() {
  const [c1, setC1] = useState('#2563EB')
  const [c2, setC2] = useState('#7C3AED')
  const [angle, setAngle] = useState(135)
  const [type, setType] = useState<'linear' | 'radial'>('linear')

  const css = type === 'linear'
    ? `background: linear-gradient(${angle}deg, ${c1}, ${c2});`
    : `background: radial-gradient(circle, ${c1}, ${c2});`

  return (
    <ToolLayout title="CSS Gradient Generator" description="Visual gradient builder with CSS code output.">
      <div className="h-48 rounded-xl border border-gray-200 mb-6" style={{ background: type === 'linear' ? `linear-gradient(${angle}deg, ${c1}, ${c2})` : `radial-gradient(circle, ${c1}, ${c2})` }} />
      <div className="grid md:grid-cols-4 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Color 1</label>
          <input type="color" value={c1} onChange={e => setC1(e.target.value)} className="w-full h-10 rounded-lg cursor-pointer" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Color 2</label>
          <input type="color" value={c2} onChange={e => setC2(e.target.value)} className="w-full h-10 rounded-lg cursor-pointer" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <select value={type} onChange={e => setType(e.target.value as any)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
            <option value="linear">Linear</option><option value="radial">Radial</option>
          </select>
        </div>
        {type === 'linear' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Angle: {angle}°</label>
            <input type="range" min={0} max={360} value={angle} onChange={e => setAngle(+e.target.value)} className="w-full" />
          </div>
        )}
      </div>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-between">
        <code className="text-sm font-mono">{css}</code>
        <CopyButton text={css} />
      </div>
    </ToolLayout>
  )
}
