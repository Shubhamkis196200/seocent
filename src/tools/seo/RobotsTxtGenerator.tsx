import { useState } from 'react'
import { ToolLayout, InputField, ResultBox } from '../../components/ToolUI'

export default function RobotsTxtGenerator() {
  const [rules, setRules] = useState([{ agent: '*', disallow: ['/admin/', '/private/'], allow: ['/'] }])
  const [sitemap, setSitemap] = useState('')
  const [crawlDelay, setCrawlDelay] = useState('')

  const output = rules.map(r => [
    `User-agent: ${r.agent}`,
    ...r.allow.filter(Boolean).map(a => `Allow: ${a}`),
    ...r.disallow.filter(Boolean).map(d => `Disallow: ${d}`),
    crawlDelay ? `Crawl-delay: ${crawlDelay}` : '',
  ].filter(Boolean).join('\n')).join('\n\n') + (sitemap ? `\n\nSitemap: ${sitemap}` : '')

  const addDisallow = (idx: number) => {
    const n = [...rules]; n[idx].disallow.push(''); setRules(n)
  }

  return (
    <ToolLayout title="Robots.txt Generator" description="Build a robots.txt file with a visual interface. Control which pages search engines can crawl."
      faqItems={[
        { q: 'What is robots.txt?', a: 'A file at your site root that tells search engine bots which pages they can/cannot crawl.' },
        { q: 'Where should robots.txt be placed?', a: 'At your domain root: https://example.com/robots.txt' },
      ]}
    >
      {rules.map((rule, ri) => (
        <div key={ri} className="border border-gray-200 rounded-xl p-4 space-y-3">
          <InputField label="User-Agent" value={rule.agent} onChange={v => { const n = [...rules]; n[ri].agent = v; setRules(n) }} placeholder="*" />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Disallow Paths</label>
            {rule.disallow.map((d, di) => (
              <div key={di} className="flex gap-2 mb-2">
                <input value={d} onChange={e => { const n = [...rules]; n[ri].disallow[di] = e.target.value; setRules(n) }} placeholder="/path/" className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                <button onClick={() => { const n = [...rules]; n[ri].disallow.splice(di, 1); setRules(n) }} className="text-red-500 text-sm px-2">✕</button>
              </div>
            ))}
            <button onClick={() => addDisallow(ri)} className="text-sm text-blue-600 hover:underline">+ Add path</button>
          </div>
        </div>
      ))}
      <div className="grid md:grid-cols-2 gap-4">
        <InputField label="Sitemap URL" value={sitemap} onChange={setSitemap} placeholder="https://example.com/sitemap.xml" />
        <InputField label="Crawl Delay (seconds)" value={crawlDelay} onChange={setCrawlDelay} placeholder="10" />
      </div>
      <ResultBox label="robots.txt" value={output} />
    </ToolLayout>
  )
}
