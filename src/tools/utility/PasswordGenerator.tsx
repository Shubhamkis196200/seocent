import { useState } from 'react'
import { ToolLayout, ResultBox } from '../../components/ToolUI'

export default function PasswordGenerator() {
  const [length, setLength] = useState(16)
  const [upper, setUpper] = useState(true)
  const [lower, setLower] = useState(true)
  const [digits, setDigits] = useState(true)
  const [symbols, setSymbols] = useState(true)
  const [password, setPassword] = useState('')

  const generate = () => {
    let chars = ''
    if (upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (lower) chars += 'abcdefghijklmnopqrstuvwxyz'
    if (digits) chars += '0123456789'
    if (symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?'
    if (!chars) chars = 'abcdefghijklmnopqrstuvwxyz'
    const arr = new Uint32Array(length)
    crypto.getRandomValues(arr)
    setPassword(Array.from(arr, v => chars[v % chars.length]).join(''))
  }

  const strength = length >= 16 && upper && lower && digits && symbols ? 'Very Strong' : length >= 12 ? 'Strong' : length >= 8 ? 'Medium' : 'Weak'
  const strengthColor = strength === 'Very Strong' ? 'text-green-600' : strength === 'Strong' ? 'text-blue-600' : strength === 'Medium' ? 'text-yellow-600' : 'text-red-600'

  return (
    <ToolLayout title="Password Generator" description="Generate secure passwords with custom options.">
      <div className="space-y-3 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Length: {length}</label>
          <input type="range" min={4} max={64} value={length} onChange={e => setLength(+e.target.value)} className="w-full" />
        </div>
        <div className="flex flex-wrap gap-4">
          {[['Uppercase', upper, setUpper], ['Lowercase', lower, setLower], ['Digits', digits, setDigits], ['Symbols', symbols, setSymbols]].map(([l, v, s]) => (
            <label key={l as string} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={v as boolean} onChange={e => (s as any)(e.target.checked)} /> {l as string}</label>
          ))}
        </div>
      </div>
      <button onClick={generate} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">Generate Password</button>
      {password && (
        <>
          <ResultBox label="Password" value={password} />
          <div className={`mt-2 text-sm font-medium ${strengthColor}`}>Strength: {strength}</div>
        </>
      )}
    </ToolLayout>
  )
}
