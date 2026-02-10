import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function SvgToBase64() {
  const [input, setInput] = useState('')
  const encoded = input.trim() ? `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(input.trim())))}` : ''

  return (
    <ToolLayout title="SVG to Base64 Converter" description="Paste SVG code and get a Base64 data URI. Use it directly in CSS background-image or HTML img src."
      faqItems={[
        { q: 'Why convert SVG to Base64?', a: 'Base64-encoded SVGs can be embedded directly in CSS or HTML, eliminating extra HTTP requests.' },
        { q: 'Is there a size limit?', a: 'No hard limit, but large Base64 strings can slow down page rendering. Keep SVGs optimized.' },
      ]}
    >
      <Textarea value={input} onChange={setInput} placeholder='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">...</svg>' rows={8} label="SVG Code" />
      <ResultBox label="Base64 Data URI" value={encoded} />
      {encoded && (
        <div className="space-y-3">
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
            <p className="text-sm font-medium text-gray-700 mb-2">CSS Usage:</p>
            <code className="text-xs text-gray-600 break-all">background-image: url('{encoded}');</code>
          </div>
          <div className="flex justify-center p-4 bg-white border border-gray-200 rounded-xl">
            <img src={encoded} alt="SVG Preview" className="max-h-32" />
          </div>
        </div>
      )}
    </ToolLayout>
  )
}
