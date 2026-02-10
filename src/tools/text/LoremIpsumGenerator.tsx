import { useState } from 'react'
import { ToolLayout, ResultBox } from '../../components/ToolUI'

const WORDS = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum'.split(' ')

function gen(count: number, type: string): string {
  if (type === 'words') return Array.from({ length: count }, (_, i) => WORDS[i % WORDS.length]).join(' ')
  if (type === 'sentences') return Array.from({ length: count }, () => {
    const len = 8 + Math.floor(Math.random() * 12)
    const s = Array.from({ length: len }, () => WORDS[Math.floor(Math.random() * WORDS.length)]).join(' ')
    return s.charAt(0).toUpperCase() + s.slice(1) + '.'
  }).join(' ')
  return Array.from({ length: count }, () => {
    const sens = 3 + Math.floor(Math.random() * 4)
    return gen(sens, 'sentences')
  }).join('\n\n')
}

export default function LoremIpsumGenerator() {
  const [count, setCount] = useState(3)
  const [type, setType] = useState('paragraphs')
  const output = gen(count, type)

  return (
    <ToolLayout title="Lorem Ipsum Generator" description="Generate placeholder text by paragraphs, words, or sentences.">
      <div className="flex gap-3 items-end mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Count</label>
          <input type="number" min={1} max={100} value={count} onChange={e => setCount(+e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 w-24 text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <select value={type} onChange={e => setType(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
            <option value="paragraphs">Paragraphs</option>
            <option value="sentences">Sentences</option>
            <option value="words">Words</option>
          </select>
        </div>
      </div>
      <ResultBox label="Generated Text" value={output} />
    </ToolLayout>
  )
}
