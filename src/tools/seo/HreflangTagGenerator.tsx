import { useState } from 'react'
import { ToolLayout, ResultBox } from '../../components/ToolUI'
import { Plus, Trash2 } from 'lucide-react'

interface LangEntry { lang: string; url: string }
const LANGS = ['en','es','fr','de','it','pt','nl','ru','ja','ko','zh','ar','hi','pl','sv','da','no','fi','tr','th']

export default function HreflangTagGenerator() {
  const [entries, setEntries] = useState<LangEntry[]>([{ lang: 'en', url: 'https://example.com/' }, { lang: 'es', url: 'https://example.com/es/' }])
  const [xDefault, setXDefault] = useState('')

  const add = () => setEntries([...entries, { lang: 'fr', url: '' }])
  const remove = (i: number) => setEntries(entries.filter((_, j) => j !== i))

  const output = entries.map(e => `<link rel="alternate" hreflang="${e.lang}" href="${e.url}" />`).join('\n') +
    (xDefault ? `\n<link rel="alternate" hreflang="x-default" href="${xDefault}" />` : '')

  return (
    <ToolLayout title="Hreflang Tag Generator" description="Generate hreflang tags for multilingual and multi-regional sites.">
      {entries.map((e, i) => (
        <div key={i} className="flex gap-2 mb-2">
          <select value={e.lang} onChange={ev => { const n = [...entries]; n[i].lang = ev.target.value; setEntries(n) }} className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-24">
            {LANGS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <input value={e.url} onChange={ev => { const n = [...entries]; n[i].url = ev.target.value; setEntries(n) }} placeholder="https://example.com/" className="border border-gray-300 rounded-lg px-3 py-2 text-sm flex-1" />
          <button onClick={() => remove(i)} className="text-red-400 hover:text-red-600"><Trash2 size={16} /></button>
        </div>
      ))}
      <button onClick={add} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 mb-4"><Plus size={14} /> Add Language</button>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">x-default URL (optional)</label>
        <input value={xDefault} onChange={e => setXDefault(e.target.value)} placeholder="https://example.com/" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
      </div>
      <ResultBox label="Hreflang Tags" value={output} />
    </ToolLayout>
  )
}
