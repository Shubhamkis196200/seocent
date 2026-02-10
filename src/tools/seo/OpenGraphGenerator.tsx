import { useState } from 'react'
import { ToolLayout, InputField, ResultBox } from '../../components/ToolUI'

export default function OpenGraphGenerator() {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [url, setUrl] = useState('')
  const [image, setImage] = useState('')
  const [type, setType] = useState('website')
  const [siteName, setSiteName] = useState('')

  const output = [
    `<meta property="og:type" content="${type}">`,
    title && `<meta property="og:title" content="${title}">`,
    desc && `<meta property="og:description" content="${desc}">`,
    url && `<meta property="og:url" content="${url}">`,
    image && `<meta property="og:image" content="${image}">`,
    siteName && `<meta property="og:site_name" content="${siteName}">`,
  ].filter(Boolean).join('\n')

  return (
    <ToolLayout title="Open Graph Generator" description="Create Open Graph meta tags for social media sharing.">
      <div className="space-y-1">
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">OG Type</label>
          <select value={type} onChange={e => setType(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full">
            {['website', 'article', 'product', 'profile', 'video.movie', 'music.song'].map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <InputField label="Title" value={title} onChange={setTitle} placeholder="Page title" />
        <InputField label="Description" value={desc} onChange={setDesc} placeholder="Brief description" />
        <InputField label="URL" value={url} onChange={setUrl} placeholder="https://example.com" />
        <InputField label="Image URL" value={image} onChange={setImage} placeholder="https://example.com/image.jpg" />
        <InputField label="Site Name" value={siteName} onChange={setSiteName} placeholder="My Website" />
      </div>
      <ResultBox label="Open Graph Tags" value={output} />
    </ToolLayout>
  )
}
