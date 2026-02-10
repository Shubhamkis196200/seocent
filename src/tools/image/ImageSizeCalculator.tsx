import { useState } from 'react'
import { ToolLayout, InputField, StatCard } from '../../components/ToolUI'

export default function ImageSizeCalculator() {
  const [w, setW] = useState('1920')
  const [h, setH] = useState('1080')
  const [dpi, setDpi] = useState('300')

  const width = parseInt(w) || 0
  const height = parseInt(h) || 0
  const d = parseInt(dpi) || 72
  const printW = (width / d).toFixed(2)
  const printH = (height / d).toFixed(2)
  const megapixels = ((width * height) / 1e6).toFixed(2)
  const ratio = width && height ? `${width / gcd(width, height)}:${height / gcd(width, height)}` : '-'

  return (
    <ToolLayout title="Image Size Calculator" description="Calculate print dimensions from pixel size and DPI. Find aspect ratio and megapixel count."
      faqItems={[
        { q: 'What DPI should I use for print?', a: '300 DPI is standard for high-quality print. 150 DPI works for large-format prints viewed from a distance.' },
        { q: 'What DPI is for web?', a: 'Web images typically display at 72-96 DPI. Retina displays use 2x pixel density.' },
      ]}
    >
      <div className="grid grid-cols-3 gap-4">
        <InputField label="Width (px)" value={w} onChange={setW} type="number" />
        <InputField label="Height (px)" value={h} onChange={setH} type="number" />
        <InputField label="DPI" value={dpi} onChange={setDpi} type="number" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="Print Width" value={`${printW}″`} />
        <StatCard label="Print Height" value={`${printH}″`} />
        <StatCard label="Megapixels" value={megapixels} />
        <StatCard label="Aspect Ratio" value={ratio} />
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-700">
        <strong>Print size at {dpi} DPI:</strong> {printW}″ × {printH}″ ({(parseFloat(printW) * 2.54).toFixed(1)} × {(parseFloat(printH) * 2.54).toFixed(1)} cm)
      </div>
    </ToolLayout>
  )
}

function gcd(a: number, b: number): number { return b === 0 ? a : gcd(b, a % b) }
