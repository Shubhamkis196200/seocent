import { useState } from 'react'
import { ToolLayout, ResultBox } from '../../components/ToolUI'
import { Plus, Trash2 } from 'lucide-react'

interface Rule { agent: string; type: 'Allow' | 'Disallow'; path: string }

export default function RobotsTxtGenerator() {
  const [rules, setRules] = useState<Rule[]>([{ agent: '*', type: 'Disallow', path: '/admin/' }])
  const [sitemap, setSitemap] = useState('')
  const [crawlDelay, setCrawlDelay] = useState('')

  const add = () => setRules([...rules, { agent: '*', type: 'Disallow', path: '/' }])
  const remove = (i: number) => setRules(rules.filter((_, j) => j !== i))
  const update = (i: number, field: keyof Rule, val: string) => { const r = [...rules]; (r[i] as any)[field] = val; setRules(r) }

  const grouped = rules.reduce((acc, r) => { (acc[r.agent] = acc[r.agent] || []).push(r); return acc }, {} as Record<string, Rule[]>)
  const output = Object.entries(grouped).map(([agent, rs]) =>
    `User-agent: ${agent}\n${rs.map(r => `${r.type}: ${r.path}`).join('\n')}`
  ).join('\n\n') + (crawlDelay ? `\nCrawl-delay: ${crawlDelay}` : '') + (sitemap ? `\n\nSitemap: ${sitemap}` : '')

  return (
    <ToolLayout title="Robots.txt Generator" description="Visual builder for robots.txt with allow/disallow rules.">
      {rules.map((r, i) => (
        <div key={i} className="flex gap-2 mb-2 items-center">
          <input value={r.agent} onChange={e => update(i, 'agent', e.target.value)} placeholder="User-agent" className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-32" />
          <select value={r.type} onChange={e => update(i, 'type', e.target.value as any)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
            <option>Allow</option><option>Disallow</option>
          </select>
          <input value={r.path} onChange={e => update(i, 'path', e.target.value)} placeholder="/path/" className="border border-gray-300 rounded-lg px-3 py-2 text-sm flex-1" />
          <button onClick={() => remove(i)} className="text-red-400 hover:text-red-600"><Trash2 size={16} /></button>
        </div>
      ))}
      <button onClick={add} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 mt-2"><Plus size={14} /> Add Rule</button>
      <div className="grid md:grid-cols-2 gap-3 mt-4">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Sitemap URL</label><input value={sitemap} onChange={e => setSitemap(e.target.value)} placeholder="https://example.com/sitemap.xml" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Crawl Delay (seconds)</label><input value={crawlDelay} onChange={e => setCrawlDelay(e.target.value)} placeholder="10" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" /></div>
      </div>
      <ResultBox label="robots.txt" value={output} />
    </ToolLayout>
  )
}
