import { useState } from 'react'
import { ToolLayout, InputField, ResultBox } from '../../components/ToolUI'

export default function TwitterCardGenerator() {
  const [card, setCard] = useState('summary_large_image')
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [image, setImage] = useState('')
  const [site, setSite] = useState('')

  const output = [
    `<meta name="twitter:card" content="${card}">`,
    title && `<meta name="twitter:title" content="${title}">`,
    desc && `<meta name="twitter:description" content="${desc}">`,
    image && `<meta name="twitter:image" content="${image}">`,
    site && `<meta name="twitter:site" content="${site}">`,
  ].filter(Boolean).join('\n')

  return (
    <ToolLayout title="Twitter Card Generator" description="Generate Twitter Card meta tags for rich link previews.">
      <div className="space-y-1">
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Card Type</label>
          <select value={card} onChange={e => setCard(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full">
            {['summary', 'summary_large_image', 'app', 'player'].map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <InputField label="Title" value={title} onChange={setTitle} placeholder="Page title" />
        <InputField label="Description" value={desc} onChange={setDesc} placeholder="Brief description" />
        <InputField label="Image URL" value={image} onChange={setImage} placeholder="https://example.com/image.jpg" />
        <InputField label="Twitter @username" value={site} onChange={setSite} placeholder="@yoursite" />
      </div>
      <ResultBox label="Twitter Card Tags" value={output} />
    </ToolLayout>
  )
}
