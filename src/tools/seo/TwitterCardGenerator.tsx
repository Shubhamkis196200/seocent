import { useState } from 'react'
import { ToolLayout, InputField, ResultBox, SelectField } from '../../components/ToolUI'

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
    site && `<meta name="twitter:site" content="${site.startsWith('@') ? site : '@' + site}">`,
  ].filter(Boolean).join('\n')

  return (
    <ToolLayout title="Twitter Card Generator" description="Generate Twitter (X) Card meta tags for rich link previews in tweets."
      faqItems={[
        { q: 'What are the Twitter Card types?', a: 'summary (small square image), summary_large_image (large banner), app (app download), and player (video/audio).' },
        { q: 'What image size for large image cards?', a: 'Use 1200×628 pixels. Minimum 300×157. Max file size 5MB.' },
      ]}
    >
      <SelectField label="Card Type" value={card} onChange={setCard} options={[
        { value: 'summary', label: 'Summary (Small Image)' },
        { value: 'summary_large_image', label: 'Summary Large Image' },
      ]} />
      <div className="grid md:grid-cols-2 gap-4">
        <InputField label="Title" value={title} onChange={setTitle} placeholder="Card Title" />
        <InputField label="@Username" value={site} onChange={setSite} placeholder="@yoursite" />
      </div>
      <InputField label="Description" value={desc} onChange={setDesc} placeholder="Brief description..." />
      <InputField label="Image URL" value={image} onChange={setImage} placeholder="https://example.com/image.jpg" />
      <ResultBox label="Twitter Card Tags" value={output} language="html" />
    </ToolLayout>
  )
}
