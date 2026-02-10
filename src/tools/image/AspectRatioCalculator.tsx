import { useState } from 'react'
import { ToolLayout, InputField, StatCard } from '../../components/ToolUI'

export default function AspectRatioCalculator() {
  const [w1, setW1] = useState('1920')
  const [h1, setH1] = useState('1080')
  const [w2, setW2] = useState('')
  const [h2, setH2] = useState('')

  const width = parseInt(w1) || 0
  const height = parseInt(h1) || 0
  const g = gcd(width, height) || 1
  const ratioW = width / g
  const ratioH = height / g

  const targetW = parseInt(w2)
  const targetH = parseInt(h2)
  const calcW = targetH && height ? Math.round((targetH * width) / height) : ''
  const calcH = targetW && width ? Math.round((targetW * height) / width) : ''

  return (
    <ToolLayout title="Aspect Ratio Calculator" description="Calculate aspect ratio from dimensions and resize while maintaining proportions. Essential for responsive design."
      faqItems={[
        { q: 'What is aspect ratio?', a: 'The proportional relationship between width and height. Common ratios: 16:9 (widescreen), 4:3 (standard), 1:1 (square).' },
        { q: 'Why maintain aspect ratio?', a: 'To prevent image distortion when resizing. Objects look stretched if proportions change.' },
      ]}
    >
      <div className="grid grid-cols-2 gap-4">
        <InputField label="Original Width" value={w1} onChange={setW1} type="number" />
        <InputField label="Original Height" value={h1} onChange={setH1} type="number" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <StatCard label="Aspect Ratio" value={`${ratioW}:${ratioH}`} />
        <StatCard label="Decimal" value={(width / (height || 1)).toFixed(4)} />
        <StatCard label="Orientation" value={width > height ? 'Landscape' : width < height ? 'Portrait' : 'Square'} />
      </div>
      <div className="border-t border-gray-200 pt-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Resize Calculator</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <InputField label="New Width" value={w2} onChange={v => { setW2(v); setH2('') }} type="number" placeholder="Enter width..." />
            {calcH && <p className="text-sm text-blue-600 mt-1">Height: <strong>{calcH}px</strong></p>}
          </div>
          <div>
            <InputField label="New Height" value={h2} onChange={v => { setH2(v); setW2('') }} type="number" placeholder="Enter height..." />
            {calcW && <p className="text-sm text-blue-600 mt-1">Width: <strong>{calcW}px</strong></p>}
          </div>
        </div>
      </div>
    </ToolLayout>
  )
}

function gcd(a: number, b: number): number { return b === 0 ? a : gcd(b, a % b) }
