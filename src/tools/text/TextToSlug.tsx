import { useState } from 'react'
import { ToolLayout, ResultBox } from '../../components/ToolUI'

export default function TextToSlug() {
  const [text, setText] = useState('')
  const slug = text.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')

  return (
    <ToolLayout title="Text to Slug Converter" description="Convert any text to a URL-friendly slug.">
      <input type="text" value={text} onChange={e => setText(e.target.value)} placeholder="Enter text to convert to slug..." className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
      <ResultBox label="URL Slug" value={slug} />
    </ToolLayout>
  )
}
