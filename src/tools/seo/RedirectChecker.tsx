import { useState } from 'react'
import { ToolLayout } from '../../components/ToolUI'

export default function RedirectChecker() {
  const [url, setUrl] = useState('')
  const [chain, setChain] = useState<string[]>([])
  const [checking, setChecking] = useState(false)

  const check = () => {
    if (!url) return
    setChecking(true)
    // Client-side simulation of redirect checking
    const simulated = [
      { from: url, to: url.replace('http://', 'https://'), status: '301 Moved Permanently' },
      { from: url.replace('http://', 'https://'), to: url.replace('http://', 'https://').replace(/\/$/, '') + '/', status: '301 Trailing Slash' },
    ]
    setTimeout(() => {
      setChain([
        `→ ${simulated[0].from}`,
        `  ${simulated[0].status}`,
        `→ ${simulated[0].to}`,
        `  200 OK (Final destination)`,
      ])
      setChecking(false)
    }, 800)
  }

  return (
    <ToolLayout title="Redirect Checker" description="Check URL redirect chains (client-side simulation demo).">
      <div className="flex gap-2">
        <input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com" className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
        <button onClick={check} disabled={checking} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 disabled:opacity-50">
          {checking ? 'Checking...' : 'Check'}
        </button>
      </div>
      {chain.length > 0 && (
        <div className="mt-6 bg-gray-50 border border-gray-200 rounded-xl p-4">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Redirect Chain:</h3>
          {chain.map((c, i) => (
            <div key={i} className={`text-sm font-mono py-1 ${c.startsWith('→') ? 'text-blue-600 font-semibold' : 'text-gray-500 ml-4'}`}>{c}</div>
          ))}
        </div>
      )}
      <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-700">
        <strong>Note:</strong> This is a client-side simulation. For real redirect checking, browser security policies (CORS) prevent following redirects from JavaScript. Use server-side tools like curl or httpstat.us for actual redirect chain analysis.
      </div>
    </ToolLayout>
  )
}
