import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function TextCaseConverter() {
  const [text, setText] = useState('')
  const [mode, setMode] = useState('upper')

  const convert = (t: string, m: string) => {
    switch (m) {
      case 'upper': return t.toUpperCase()
      case 'lower': return t.toLowerCase()
      case 'title': return t.replace(/\w\S*/g, w => w[0].toUpperCase() + w.slice(1).toLowerCase())
      case 'sentence': return t.replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase())
      case 'camel': return t.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase())
      case 'pascal': return t.toLowerCase().replace(/(^|[^a-zA-Z0-9]+)(.)/g, (_, __, c) => c.toUpperCase())
      case 'snake': return t.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '')
      case 'kebab': return t.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
      case 'dot': return t.toLowerCase().replace(/\s+/g, '.').replace(/[^a-z0-9.]/g, '')
      case 'toggle': return [...t].map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join('')
      default: return t
    }
  }

  const modes = [
    { v: 'upper', l: 'UPPERCASE' }, { v: 'lower', l: 'lowercase' }, { v: 'title', l: 'Title Case' },
    { v: 'sentence', l: 'Sentence case' }, { v: 'camel', l: 'camelCase' }, { v: 'pascal', l: 'PascalCase' },
    { v: 'snake', l: 'snake_case' }, { v: 'kebab', l: 'kebab-case' }, { v: 'dot', l: 'dot.case' },
    { v: 'toggle', l: 'tOGGLE cASE' },
  ]

  return (
    <ToolLayout
      title="Text Case Converter"
      description="Convert text between UPPER, lower, Title, camelCase, snake_case, kebab-case, and more case formats instantly."
      faqItems={[
        { q: 'What is camelCase?', a: 'camelCase starts lowercase and capitalizes the first letter of each subsequent word with no separators. Common in JavaScript.' },
        { q: 'When should I use kebab-case?', a: 'kebab-case is commonly used in URLs, CSS class names, and file names.' },
      ]}
    >
      <Textarea value={text} onChange={setText} placeholder="Type or paste text to convert..." rows={6} />
      <div className="flex flex-wrap gap-2">
        {modes.map(m => (
          <button key={m.v} onClick={() => setMode(m.v)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${mode === m.v ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>{m.l}</button>
        ))}
      </div>
      <ResultBox label={modes.find(m => m.v === mode)?.l || 'Result'} value={convert(text, mode)} />
    </ToolLayout>
  )
}
