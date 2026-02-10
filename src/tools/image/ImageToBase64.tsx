import { useState, useCallback } from 'react'
import { ToolLayout, ResultBox } from '../../components/ToolUI'

export default function ImageToBase64() {
  const [result, setResult] = useState('')
  const [info, setInfo] = useState<{ name: string; size: string; type: string } | null>(null)

  const handleFile = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setInfo({ name: file.name, size: `${(file.size / 1024).toFixed(1)} KB`, type: file.type })
    const reader = new FileReader()
    reader.onload = () => setResult(reader.result as string)
    reader.readAsDataURL(file)
  }, [])

  return (
    <ToolLayout title="Image to Base64 Converter" description="Upload an image and get its Base64-encoded data URI. Supports PNG, JPG, GIF, SVG, and WebP formats."
      faqItems={[
        { q: 'What image formats are supported?', a: 'All formats your browser supports: PNG, JPG, GIF, SVG, WebP, BMP, and more.' },
        { q: 'When should I use Base64 images?', a: 'For small images (icons, logos) to reduce HTTP requests. Avoid for large images as Base64 is ~33% larger than binary.' },
      ]}
    >
      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition">
        <input type="file" accept="image/*" onChange={handleFile} className="hidden" id="img-upload" />
        <label htmlFor="img-upload" className="cursor-pointer">
          <div className="text-gray-400 text-sm">Click to upload or drag an image here</div>
          <div className="text-xs text-gray-300 mt-1">PNG, JPG, GIF, SVG, WebP</div>
        </label>
      </div>
      {info && (
        <div className="flex gap-4 text-sm text-gray-600">
          <span><strong>File:</strong> {info.name}</span>
          <span><strong>Size:</strong> {info.size}</span>
          <span><strong>Type:</strong> {info.type}</span>
        </div>
      )}
      {result && (
        <div className="flex justify-center p-4 bg-white border border-gray-200 rounded-xl">
          <img src={result} alt="Preview" className="max-h-48 object-contain" />
        </div>
      )}
      <ResultBox label="Base64 Data URI" value={result} />
    </ToolLayout>
  )
}
