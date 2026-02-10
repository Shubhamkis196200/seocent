import { useState } from 'react'
import { ToolLayout, InputField, ResultBox } from '../../components/ToolUI'

export default function MetaTagGenerator() {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [keywords, setKeywords] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const output = [
    `<meta charset="UTF-8">`,
    `<meta name="viewport" content="width=device-width, initial-scale=1.0">`,
    title && `<title>${title}</title>`,
    desc && `<meta name="description" content="${desc}">`,
    keywords && `<meta name="keywords" content="${keywords}">`,
    author && `<meta name="author" content="${author}">`,
    '',
    '<!-- Open Graph -->',
    title && `<meta property="og:title" content="${title}">`,
    desc && `<meta property="og:description" content="${desc}">`,
    url && `<meta property="og:url" content="${url}">`,
    `<meta property="og:type" content="website">`,
    '',
    '<!-- Twitter Card -->',
    `<meta name="twitter:card" content="summary_large_image">`,
    title && `<meta name="twitter:title" content="${title}">`,
    desc && `<meta name="twitter:description" content="${desc}">`,
    '',
    url && `<link rel="canonical" href="${url}">`,
  ].filter(Boolean).join('\n')

  return (
    <ToolLayout
      title="Meta Tag Generator"
      description="Generate complete HTML meta tags including Open Graph and Twitter Card tags for better SEO and social sharing."
      faqItems={[
        { q: 'What are meta tags?', a: 'Meta tags are HTML elements that provide metadata about a web page. They help search engines understand page content.' },
        { q: 'What is the ideal meta description length?', a: 'Keep descriptions between 120-155 characters for optimal display in search results.' },
        { q: 'Are meta keywords still important?', a: 'Google no longer uses the keywords meta tag for ranking, but some other search engines may still consider it.' },
      ]}
    >
      <div className="grid md:grid-cols-2 gap-4">
        <InputField label="Page Title" value={title} onChange={setTitle} placeholder="My Awesome Page" />
        <InputField label="Author" value={author} onChange={setAuthor} placeholder="John Doe" />
      </div>
      <InputField label="Meta Description" value={desc} onChange={setDesc} placeholder="A brief description of your page (120-155 chars)" />
      {desc && <p className={`text-xs mt-1 ${desc.length > 155 ? 'text-red-500' : desc.length > 120 ? 'text-yellow-600' : 'text-green-600'}`}>{desc.length}/155 characters</p>}
      <InputField label="Keywords (comma-separated)" value={keywords} onChange={setKeywords} placeholder="seo, tools, free" />
      <InputField label="Canonical URL" value={url} onChange={setUrl} placeholder="https://example.com/page" />
      <ResultBox label="Generated Meta Tags" value={output} language="html" />
    </ToolLayout>
  )
}
