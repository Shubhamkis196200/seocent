import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function XmlSitemapGenerator() {
  const [urls, setUrls] = useState('')
  const [freq, setFreq] = useState('weekly')
  const [priority, setPriority] = useState('0.8')
  const today = new Date().toISOString().split('T')[0]

  const lines = urls.split('\n').map(u => u.trim()).filter(Boolean)
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${lines.map(u => `  <url>
    <loc>${u}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${freq}</changefreq>
    <priority>${priority}</priority>
  </url>`).join('\n')}
</urlset>`

  return (
    <ToolLayout title="XML Sitemap Generator" description="Input URLs to generate a valid XML sitemap.">
      <Textarea value={urls} onChange={setUrls} placeholder="Enter one URL per line:&#10;https://example.com/&#10;https://example.com/about&#10;https://example.com/contact" rows={6} />
      <div className="flex gap-3 mt-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Change Frequency</label>
          <select value={freq} onChange={e => setFreq(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
            {['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never'].map(f => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
          <select value={priority} onChange={e => setPriority(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
            {['1.0', '0.9', '0.8', '0.7', '0.6', '0.5', '0.4', '0.3', '0.2', '0.1'].map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>
      {lines.length > 0 && <ResultBox label={`XML Sitemap (${lines.length} URLs)`} value={xml} />}
    </ToolLayout>
  )
}
