import { useState } from 'react'
import { ToolLayout, ResultBox } from '../../components/ToolUI'

export default function TextToSlug() {
  const [text, setText] = useState('')
  const slug = text.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')

  return (
    <ToolLayout
      title="Text to Slug Converter"
      description="Convert any text into a clean, URL-friendly slug. Perfect for blog posts, product pages, and SEO-friendly URLs."
      faqItems={[
        { q: 'What is a URL slug?', a: 'A slug is the part of a URL that identifies a page in a human-readable form. For example, in seocent.com/tools/text-to-slug, "text-to-slug" is the slug.' },
        { q: 'Why are slugs important for SEO?', a: 'Clean, descriptive slugs help search engines understand page content and improve click-through rates in search results.' },
      ]}
    >
      <input type="text" value={text} onChange={e => setText(e.target.value)} placeholder="Enter text to convert to a URL slug..." className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
      <ResultBox label="URL Slug" value={slug} />
      {slug && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-700"><strong>Example URL:</strong> https://example.com/blog/<span className="font-mono font-bold">{slug}</span></p>
        </div>
      )}
    </ToolLayout>
  )
}
