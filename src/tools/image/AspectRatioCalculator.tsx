import { useState } from 'react'
import { ToolLayout, InputField } from '../../components/ToolUI'

function gcd(a: number, b: number): number { return b ? gcd(b, a % b) : a }

export default function AspectRatioCalculator() {
  const [w, setW] = useState('1920')
  const [h, setH] = useState('1080')
  const [nw, setNw] = useState('')
  const [nh, setNh] = useState('')
  const g = gcd(+w, +h)
  const rw = +w / (g || 1), rh = +h / (g || 1)
  const calcH = nw ? Math.round(+nw * +h / +w) : ''
  const calcW = nh ? Math.round(+nh * +w / +h) : ''

  return (
    <ToolLayout title="Aspect Ratio Calculator" description="Calculate aspect ratio and resize dimensions proportionally.">
      <div className="grid md:grid-cols-2 gap-3">
        <InputField label="Width" value={w} onChange={setW} type="number" />
        <InputField label="Height" value={h} onChange={setH} type="number" />
      </div>
      <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
        <div className="text-2xl font-bold text-blue-600">{rw}:{rh}</div>
        <div className="text-xs text-gray-500">Aspect Ratio</div>
      </div>
      <h3 className="text-sm font-bold text-gray-700 mt-6 mb-2">Resize by width or height:</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
          <InputField label="New Width" value={nw} onChange={setNw} type="number" placeholder="Enter new width" />
          <div className="text-sm text-gray-600">Height: <strong>{calcH || '—'}</strong></div>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
          <InputField label="New Height" value={nh} onChange={setNh} type="number" placeholder="Enter new height" />
          <div className="text-sm text-gray-600">Width: <strong>{calcW || '—'}</strong></div>
        </div>
      </div>
    </ToolLayout>
  )
}
