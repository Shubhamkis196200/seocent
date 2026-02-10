import { useState } from 'react'
import { ToolLayout, InputField, ResultBox } from '../../components/ToolUI'

export default function CanonicalTagGenerator() {
  const [url, setUrl] = useState('')
  return (
    <ToolLayout title="Canonical Tag Generator" description="Generate proper canonical link tags to avoid duplicate content issues.">
      <InputField label="Canonical URL" value={url} onChange={setUrl} placeholder="https://example.com/original-page" />
      {url && <ResultBox label="Canonical Tag" value={`<link rel="canonical" href="${url}" />`} />}
      <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-4">
        <h3 className="font-semibold text-sm text-gray-900">When to use canonical tags:</h3>
        <ul className="text-sm text-gray-600 mt-2 space-y-1 list-disc ml-4">
          <li>When multiple URLs serve the same or very similar content</li>
          <li>When you have HTTP and HTTPS versions of a page</li>
          <li>When URL parameters create duplicate pages</li>
          <li>When content is syndicated across multiple sites</li>
        </ul>
      </div>
    </ToolLayout>
  )
}
