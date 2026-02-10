import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function SvgToBase64() {
  const [svg, setSvg] = useState('')
  const base64 = svg ? `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}` : ''

  return (
    <ToolLayout title="SVG to Base64" description="Paste SVG code and get a Base64 data URI.">
      <Textarea value={svg} onChange={setSvg} placeholder='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">...</svg>' rows={6} />
      {base64 && (
        <>
          <div className="mt-4"><img src={base64} alt="SVG Preview" className="max-h-48 rounded-lg border border-gray-200 bg-white p-2" /></div>
          <ResultBox label="Base64 Data URI" value={base64} />
        </>
      )}
    </ToolLayout>
  )
}
