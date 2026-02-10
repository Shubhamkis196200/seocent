import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

const convert = (text: string, mode: string): string => {
  switch (mode) {
    case 'upper': return text.toUpperCase()
    case 'lower': return text.toLowerCase()
    case 'title': return text.replace(/\w\S*/g, t => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase())
    case 'sentence': return text.replace(/(^\s*\w|[.!?]\s+\w)/g, c => c.toUpperCase())
    case 'camel': return text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase())
    case 'snake': return text.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '')
    case 'kebab': return text.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '')
    default: return text
  }
}

export default function TextCaseConverter() {
  const [text, setText] = useState('')
  const [mode, setMode] = useState('upper')
  const modes = [['upper', 'UPPER CASE'], ['lower', 'lower case'], ['title', 'Title Case'], ['sentence', 'Sentence case'], ['camel', 'camelCase'], ['snake', 'snake_case'], ['kebab', 'kebab-case']]

  return (
    <ToolLayout title="Text Case Converter" description="Convert text to UPPER, lower, Title, Sentence, camelCase, snake_case, kebab-case.">
      <Textarea value={text} onChange={setText} placeholder="Enter text to convert..." />
      <div className="flex flex-wrap gap-2 mt-4">
        {modes.map(([k, l]) => (
          <button key={k} onClick={() => setMode(k)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${mode === k ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>{l}</button>
        ))}
      </div>
      <ResultBox label="Converted Text" value={convert(text, mode)} />
    </ToolLayout>
  )
}
