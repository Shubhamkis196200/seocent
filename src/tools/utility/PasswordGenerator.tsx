import { useState, useCallback } from 'react'
import { ToolLayout, ResultBox } from '../../components/ToolUI'

export default function PasswordGenerator() {
  const [length, setLength] = useState(16)
  const [upper, setUpper] = useState(true)
  const [lower, setLower] = useState(true)
  const [digits, setDigits] = useState(true)
  const [symbols, setSymbols] = useState(true)
  const [exclude, setExclude] = useState('')
  const [password, setPassword] = useState('')
  const [history, setHistory] = useState<string[]>([])

  const generate = useCallback(() => {
    let chars = ''
    if (upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (lower) chars += 'abcdefghijklmnopqrstuvwxyz'
    if (digits) chars += '0123456789'
    if (symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?'
    if (exclude) chars = chars.split('').filter(c => !exclude.includes(c)).join('')
    if (!chars) { setPassword('Select at least one character type'); return }
    const arr = new Uint32Array(length)
    crypto.getRandomValues(arr)
    const pw = Array.from(arr, v => chars[v % chars.length]).join('')
    setPassword(pw)
    setHistory(prev => [pw, ...prev.slice(0, 9)])
  }, [length, upper, lower, digits, symbols, exclude])

  const strength = (() => {
    if (!password || password.length < 8) return { label: 'Weak', color: 'bg-red-500', pct: 20 }
    let score = 0
    if (password.length >= 12) score++
    if (password.length >= 16) score++
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++
    if (/\d/.test(password)) score++
    if (/[^a-zA-Z0-9]/.test(password)) score++
    if (score <= 2) return { label: 'Fair', color: 'bg-yellow-500', pct: 40 }
    if (score <= 3) return { label: 'Good', color: 'bg-blue-500', pct: 60 }
    if (score <= 4) return { label: 'Strong', color: 'bg-green-500', pct: 80 }
    return { label: 'Very Strong', color: 'bg-green-600', pct: 100 }
  })()

  return (
    <ToolLayout title="Password Generator" description="Generate secure, random passwords with customizable length and character types. Uses cryptographic randomness."
      faqItems={[
        { q: 'How secure are these passwords?', a: 'Passwords are generated using crypto.getRandomValues(), a cryptographically secure random number generator built into your browser.' },
        { q: 'What makes a strong password?', a: '16+ characters with a mix of uppercase, lowercase, digits, and symbols. Avoid dictionary words and patterns.' },
      ]}
    >
      <div className="space-y-4">
        <div className="flex items-end gap-4 flex-wrap">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Length: {length}</label>
            <input type="range" min={4} max={128} value={length} onChange={e => setLength(parseInt(e.target.value))} className="w-48" />
          </div>
          <button onClick={generate} className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 font-medium">Generate Password</button>
        </div>
        <div className="flex flex-wrap gap-3">
          {[
            { label: 'Uppercase (A-Z)', checked: upper, set: setUpper },
            { label: 'Lowercase (a-z)', checked: lower, set: setLower },
            { label: 'Digits (0-9)', checked: digits, set: setDigits },
            { label: 'Symbols (!@#...)', checked: symbols, set: setSymbols },
          ].map(o => (
            <label key={o.label} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={o.checked} onChange={e => o.set(e.target.checked)} className="rounded" />
              {o.label}
            </label>
          ))}
        </div>
        <div>
          <label className="block text-xs text-gray-500 mb-1">Exclude characters</label>
          <input type="text" value={exclude} onChange={e => setExclude(e.target.value)} placeholder="e.g., 0OlI1" className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm w-48" />
        </div>
      </div>
      <ResultBox label="Generated Password" value={password} />
      {password && (
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-gray-500">Strength:</span>
            <span className="text-xs font-medium">{strength.label}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className={`h-2 rounded-full ${strength.color} transition-all`} style={{ width: `${strength.pct}%` }} />
          </div>
        </div>
      )}
      {history.length > 1 && (
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">History</h3>
          <div className="space-y-1">
            {history.slice(1).map((h, i) => <div key={i} className="text-xs font-mono text-gray-400 truncate">{h}</div>)}
          </div>
        </div>
      )}
    </ToolLayout>
  )
}
