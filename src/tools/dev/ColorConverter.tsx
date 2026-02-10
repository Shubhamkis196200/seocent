import { useState } from 'react'
import { ToolLayout } from '../../components/ToolUI'
import { CopyButton } from '../../components/ToolUI'

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16)
  return { r, g, b }
}
export function rgbToHex(r: number, g: number, b: number) {
  return '#' + [r, g, b].map(x => Math.max(0, Math.min(255, x)).toString(16).padStart(2, '0')).join('')
}
function rgbToHsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h = 0, s = 0, l = (max + min) / 2
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) }
}

export default function ColorConverter() {
  const [hex, setHex] = useState('#2563EB')
  const rgb = hexToRgb(hex)
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b)

  return (
    <ToolLayout title="Color Converter" description="Convert between HEX, RGB, and HSL with color picker.">
      <div className="flex gap-4 items-start">
        <input type="color" value={hex} onChange={e => setHex(e.target.value)} className="w-20 h-20 rounded-xl cursor-pointer border-0" />
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700 w-12">HEX:</label>
            <input value={hex.toUpperCase()} onChange={e => setHex(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm font-mono flex-1" />
            <CopyButton text={hex.toUpperCase()} />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700 w-12">RGB:</label>
            <input value={`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`} readOnly className="border border-gray-300 rounded-lg px-3 py-2 text-sm font-mono flex-1 bg-gray-50" />
            <CopyButton text={`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`} />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700 w-12">HSL:</label>
            <input value={`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`} readOnly className="border border-gray-300 rounded-lg px-3 py-2 text-sm font-mono flex-1 bg-gray-50" />
            <CopyButton text={`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`} />
          </div>
        </div>
      </div>
      <div className="mt-6 h-24 rounded-xl border border-gray-200" style={{ backgroundColor: hex }} />
    </ToolLayout>
  )
}
