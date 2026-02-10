import { useState } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function Sha256Generator() {
  const [input, setInput] = useState('')
  const [hash, setHash] = useState('')

  const generate = async () => {
    const msgBuffer = new TextEncoder().encode(input)
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer)
    const hashArray = Array.from(new Uint8Array(hashBuffer))
    setHash(hashArray.map(b => b.toString(16).padStart(2, '0')).join(''))
  }

  return (
    <ToolLayout title="SHA-256 Generator" description="Generate SHA-256 hash from text input.">
      <Textarea value={input} onChange={v => { setInput(v); setHash('') }} placeholder="Enter text to hash..." rows={4} />
      <button onClick={generate} className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">Generate SHA-256</button>
      {hash && <ResultBox label="SHA-256 Hash" value={hash} />}
    </ToolLayout>
  )
}
