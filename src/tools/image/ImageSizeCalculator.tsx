import { useState } from 'react'
import { ToolLayout, InputField } from '../../components/ToolUI'

export default function ImageSizeCalculator() {
  const [w, setW] = useState('1920')
  const [h, setH] = useState('1080')
  const [dpi, setDpi] = useState('300')
  const pw = (+w / +dpi).toFixed(2)
  const ph = (+h / +dpi).toFixed(2)
  const pwCm = (+w / +dpi * 2.54).toFixed(2)
  const phCm = (+h / +dpi * 2.54).toFixed(2)

  return (
    <ToolLayout title="Image Size Calculator" description="Calculate print size from image dimensions and DPI.">
      <div className="grid md:grid-cols-3 gap-3">
        <InputField label="Width (pixels)" value={w} onChange={setW} type="number" />
        <InputField label="Height (pixels)" value={h} onChange={setH} type="number" />
        <InputField label="DPI" value={dpi} onChange={setDpi} type="number" />
      </div>
      <div className="grid md:grid-cols-2 gap-4 mt-6">
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-blue-600">{pw}" × {ph}"</div>
          <div className="text-xs text-gray-500 mt-1">Print size (inches)</div>
        </div>
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-blue-600">{pwCm} × {phCm} cm</div>
          <div className="text-xs text-gray-500 mt-1">Print size (centimeters)</div>
        </div>
      </div>
    </ToolLayout>
  )
}
