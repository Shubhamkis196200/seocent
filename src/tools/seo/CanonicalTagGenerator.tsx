import { useState } from 'react'
import { ToolLayout, InputField, ResultBox } from '../../components/ToolUI'

export default function CanonicalTagGenerator() {
  const [url, setUrl] = useState('')

  return (
    <ToolLayout title="Canonical Tag Generator" description="Generate the correct canonical link tag to prevent duplicate content issues. Essential for SEO."
      faqItems={[
        { q: 'What is a canonical tag?', a: 'A canonical tag tells search engines which version of a URL is the "master" copy, preventing duplicate content issues.' },
        { q: 'When should I use canonical tags?', a: 'Use them when the same content is accessible via multiple URLs, e.g., with/without www, HTTP/HTTPS, or URL parameters.' },
      ]}
    >
      <InputField label="Canonical URL" value={url} onChange={setUrl} placeholder="https://example.com/my-page" />
      <ResultBox label="Canonical Tag" value={url ? `<link rel="canonical" href="${url}">` : ''} language="html" />
      {url && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-700">
          <strong>Tip:</strong> Place this tag in the <code>&lt;head&gt;</code> section of every page. Self-referencing canonicals are a best practice.
        </div>
      )}
    </ToolLayout>
  )
}
