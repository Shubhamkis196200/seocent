import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function JsonFormatter() {
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [output, setOutput] = useState('')

  const format = () => {
    try { setOutput(JSON.stringify(JSON.parse(input), null, 2)); setError('') }
    catch (e: any) { setError(e.message); setOutput('') }
  }
  const minify = () => {
    try { setOutput(JSON.stringify(JSON.parse(input))); setError('') }
    catch (e: any) { setError(e.message); setOutput('') }
  }

  return (
    <ToolLayout title="JSON Formatter / Validator" description="Prettify, minify, and validate JSON data.">
      <Textarea value={input} onChange={setInput} placeholder='Paste JSON here... e.g. {"name":"SEOCent","tools":50}' rows={8} />
      <div className="flex gap-2 mt-3">
        <button onClick={format} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">Format / Prettify</button>
        <button onClick={minify} className="px-4 py-2 bg-gray-600 text-white rounded-lg text-sm hover:bg-gray-700">Minify</button>
      </div>
      {error && <div className="mt-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">❌ {error}</div>}
      {output && <ResultBox label="Output" value={output} />}
    </ToolLayout>
  )
}
