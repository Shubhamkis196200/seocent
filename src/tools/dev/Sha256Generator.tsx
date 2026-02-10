import { useState, useEffect } from 'react'
import { ToolLayout, Textarea, ResultBox } from '../../components/ToolUI'

export default function Sha256Generator() {
  const [input, setInput] = useState('')
  const [hash, setHash] = useState('')

  useEffect(() => {
    if (!input) { setHash(''); return }
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(input)).then(buf => {
      setHash(Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join(''))
    })
  }, [input])

  return (
    <ToolLayout title="SHA-256 Hash Generator" description="Generate SHA-256 cryptographic hashes from text. Uses the Web Crypto API for fast, accurate hashing."
      faqItems={[
        { q: 'Is SHA-256 secure?', a: 'Yes, SHA-256 is currently considered cryptographically secure and is widely used in SSL, blockchain, and password hashing.' },
        { q: 'Can SHA-256 be reversed?', a: 'No. SHA-256 is a one-way hash function. You cannot derive the original input from the hash.' },
      ]}
    >
      <Textarea value={input} onChange={setInput} placeholder="Enter text to generate SHA-256 hash..." rows={6} label="Input Text" />
      <ResultBox label="SHA-256 Hash" value={hash} />
    </ToolLayout>
  )
}
