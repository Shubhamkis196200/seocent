import { useState } from 'react'
import { ToolLayout, InputField, ResultBox, SelectField } from '../../components/ToolUI'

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
    `<meta property="og:locale" content="en_US">`,
  ].filter(Boolean).join('\n')

  return (
    <ToolLayout title="Open Graph Generator" description="Create Open Graph meta tags for rich social media previews on Facebook, LinkedIn, and more."
      faqItems={[
        { q: 'What is Open Graph?', a: 'Open Graph is a protocol created by Facebook that controls how URLs are displayed when shared on social media.' },
        { q: 'What image size should I use?', a: 'The recommended OG image size is 1200×630 pixels for optimal display across platforms.' },
      ]}
    >
      <div className="grid md:grid-cols-2 gap-4">
        <InputField label="Title" value={title} onChange={setTitle} placeholder="Page Title" />
        <InputField label="Site Name" value={siteName} onChange={setSiteName} placeholder="My Website" />
      </div>
      <InputField label="Description" value={desc} onChange={setDesc} placeholder="Brief description..." />
      <div className="grid md:grid-cols-2 gap-4">
        <InputField label="URL" value={url} onChange={setUrl} placeholder="https://example.com" />
        <InputField label="Image URL" value={image} onChange={setImage} placeholder="https://example.com/image.jpg" />
      </div>
      <SelectField label="Type" value={type} onChange={setType} options={[
        { value: 'website', label: 'Website' }, { value: 'article', label: 'Article' },
        { value: 'product', label: 'Product' }, { value: 'profile', label: 'Profile' },
      ]} />
      <ResultBox label="Open Graph Tags" value={output} language="html" />
    </ToolLayout>
  )
}
