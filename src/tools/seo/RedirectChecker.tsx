import { useState } from 'react'
import { ToolLayout, InputField } from '../../components/ToolUI'

export default function RedirectChecker() {
  const [url, setUrl] = useState('')
  const [results, setResults] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const check = async () => {
    if (!url) return
    setLoading(true)
    setResults([])
    try {
      const fullUrl = url.startsWith('http') ? url : `https://${url}`
      const res = await fetch(fullUrl, { method: 'HEAD', redirect: 'follow' })
      const chain = [`${fullUrl} → ${res.status} ${res.statusText}`]
      if (res.redirected) chain.push(`Final URL: ${res.url}`)
      else chain.push('No redirect detected (direct response)')
      setResults(chain)
    } catch {
      setResults([`Note: Browser CORS restrictions prevent checking most external URLs.`, `For accurate redirect checking, use server-side tools or browser DevTools Network tab.`, `Entered URL: ${url}`])
    }
    setLoading(false)
  }

  return (
    <ToolLayout title="Redirect Checker" description="Check URL redirect chains and final destination. Identify redirect loops and unnecessary redirect hops."
      faqItems={[
        { q: 'Why check redirects?', a: 'Too many redirects slow down page load and waste crawl budget. Each redirect adds latency.' },
        { q: 'What redirect types exist?', a: '301 (permanent), 302 (temporary), 307 (temporary, preserves method), 308 (permanent, preserves method).' },
      ]}
    >
      <div className="flex gap-3">
        <div className="flex-1">
          <InputField label="URL to Check" value={url} onChange={setUrl} placeholder="https://example.com" />
        </div>
        <button onClick={check} disabled={loading} className="self-end px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'Checking...' : 'Check'}
        </button>
      </div>
      {results.length > 0 && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-2">
          {results.map((r, i) => (
            <div key={i} className="text-sm font-mono text-gray-700 flex items-start gap-2">
              <span className="text-blue-500">→</span> {r}
            </div>
          ))}
        </div>
      )}
    </ToolLayout>
  )
}
