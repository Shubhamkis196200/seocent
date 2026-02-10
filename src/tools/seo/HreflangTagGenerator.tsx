import { useState } from 'react'
import { ToolLayout, InputField, ResultBox } from '../../components/ToolUI'

const languages = [
  { code: 'en', label: 'English' }, { code: 'es', label: 'Spanish' }, { code: 'fr', label: 'French' },
  { code: 'de', label: 'German' }, { code: 'it', label: 'Italian' }, { code: 'pt', label: 'Portuguese' },
  { code: 'nl', label: 'Dutch' }, { code: 'ru', label: 'Russian' }, { code: 'ja', label: 'Japanese' },
  { code: 'zh', label: 'Chinese' }, { code: 'ko', label: 'Korean' }, { code: 'ar', label: 'Arabic' },
  { code: 'hi', label: 'Hindi' }, { code: 'sv', label: 'Swedish' }, { code: 'da', label: 'Danish' },
  { code: 'x-default', label: 'Default / Fallback' },
]

export default function HreflangTagGenerator() {
  const [entries, setEntries] = useState([{ lang: 'en', url: '' }, { lang: 'es', url: '' }])

  const addEntry = () => setEntries([...entries, { lang: 'fr', url: '' }])
  const output = entries.filter(e => e.url).map(e => `<link rel="alternate" hreflang="${e.lang}" href="${e.url}">`).join('\n')

  return (
    <ToolLayout title="Hreflang Tag Generator" description="Generate hreflang tags for multilingual and multi-regional websites. Help Google serve the right language version."
      faqItems={[
        { q: 'What are hreflang tags?', a: 'Hreflang tags tell search engines which language version of a page to show to users in different countries or languages.' },
        { q: 'Should I include x-default?', a: 'Yes, x-default specifies the fallback page for users whose language doesn\'t match any hreflang tag.' },
      ]}
    >
      {entries.map((e, i) => (
        <div key={i} className="flex gap-3 items-end">
          <div className="w-40">
            <label className="block text-xs text-gray-500 mb-1">Language</label>
            <select value={e.lang} onChange={ev => { const n = [...entries]; n[i].lang = ev.target.value; setEntries(n) }} className="w-full border border-gray-300 rounded-lg px-2 py-2 text-sm bg-white">
              {languages.map(l => <option key={l.code} value={l.code}>{l.label} ({l.code})</option>)}
            </select>
          </div>
          <div className="flex-1">
            <InputField label="" value={e.url} onChange={v => { const n = [...entries]; n[i].url = v; setEntries(n) }} placeholder={`https://example.com/${e.lang}/page`} />
          </div>
          {entries.length > 2 && <button onClick={() => setEntries(entries.filter((_, j) => j !== i))} className="text-red-500 text-sm pb-2">✕</button>}
        </div>
      ))}
      <button onClick={addEntry} className="text-sm text-blue-600 hover:underline">+ Add Language</button>
      <ResultBox label="Hreflang Tags" value={output} language="html" />
    </ToolLayout>
  )
}
