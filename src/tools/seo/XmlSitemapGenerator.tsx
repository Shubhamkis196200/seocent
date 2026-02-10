import { useState } from 'react'
import { ToolLayout, ResultBox } from '../../components/ToolUI'

export default function XmlSitemapGenerator() {
  const [urls, setUrls] = useState('')
  const [freq, setFreq] = useState('weekly')

  const lines = urls.split('\n').map(u => u.trim()).filter(u => u.startsWith('http'))
  const output = lines.length ? `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${lines.map(u => `  <url>
    <loc>${u}</loc>
    <changefreq>${freq}</changefreq>
    <priority>0.8</priority>
  </url>`).join('\n')}
</urlset>` : ''

  return (
    <ToolLayout title="XML Sitemap Generator" description="Generate a valid XML sitemap from a list of URLs. Helps search engines discover and index all your pages."
      faqItems={[
        { q: 'What is an XML sitemap?', a: 'An XML sitemap lists your website pages so search engines can find and crawl them efficiently.' },
        { q: 'Where do I put my sitemap?', a: 'Upload it to your root domain (e.g., https://example.com/sitemap.xml) and reference it in robots.txt.' },
      ]}
    >
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Enter URLs (one per line)</label>
        <textarea value={urls} onChange={e => setUrls(e.target.value)} placeholder="https://example.com/&#10;https://example.com/about&#10;https://example.com/contact" rows={8} className="w-full border border-gray-300 rounded-xl p-4 text-sm font-mono focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-y" />
        <p className="text-xs text-gray-400 mt-1">{lines.length} valid URL{lines.length !== 1 ? 's' : ''} detected</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Change Frequency</label>
        <select value={freq} onChange={e => setFreq(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white">
          {['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never'].map(f => <option key={f} value={f}>{f}</option>)}
        </select>
      </div>
      <ResultBox label="XML Sitemap" value={output} language="xml" />
    </ToolLayout>
  )
}
