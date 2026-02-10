import { useState } from 'react'
import { ToolLayout, InputField, ResultBox, SelectField, Textarea } from '../../components/ToolUI'

export default function SchemaMarkupGenerator() {
  const [type, setType] = useState('Article')
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const [url, setUrl] = useState('')
  const [image, setImage] = useState('')
  const [author, setAuthor] = useState('')
  const [datePublished, setDatePublished] = useState('')
  const [faqItems, setFaqItems] = useState<{ q: string; a: string }[]>([{ q: '', a: '' }])

  const buildSchema = () => {
    const base: any = { '@context': 'https://schema.org', '@type': type }
    if (type === 'Article' || type === 'BlogPosting') {
      if (name) base.headline = name
      if (desc) base.description = desc
      if (url) base.url = url
      if (image) base.image = image
      if (author) base.author = { '@type': 'Person', name: author }
      if (datePublished) base.datePublished = datePublished
    } else if (type === 'FAQPage') {
      base.mainEntity = faqItems.filter(f => f.q && f.a).map(f => ({
        '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    } else if (type === 'Product') {
      if (name) base.name = name
      if (desc) base.description = desc
      if (image) base.image = image
    } else if (type === 'Organization') {
      if (name) base.name = name
      if (desc) base.description = desc
      if (url) base.url = url
      if (image) base.logo = image
    } else {
      if (name) base.name = name
      if (desc) base.description = desc
      if (url) base.url = url
    }
    return JSON.stringify(base, null, 2)
  }

  return (
    <ToolLayout title="Schema Markup Generator" description="Generate JSON-LD structured data for Article, FAQ, Product, Organization, and more. Improve your rich snippets in Google."
      faqItems={[
        { q: 'What is Schema Markup?', a: 'Schema markup is structured data code that helps search engines understand your content and display rich snippets.' },
        { q: 'Which format should I use?', a: 'Google recommends JSON-LD format, which is what this tool generates.' },
      ]}
    >
      <SelectField label="Schema Type" value={type} onChange={setType} options={[
        { value: 'Article', label: 'Article' }, { value: 'BlogPosting', label: 'Blog Post' },
        { value: 'FAQPage', label: 'FAQ Page' }, { value: 'Product', label: 'Product' },
        { value: 'Organization', label: 'Organization' }, { value: 'WebSite', label: 'Website' },
        { value: 'LocalBusiness', label: 'Local Business' },
      ]} />
      {type !== 'FAQPage' ? (
        <div className="space-y-4">
          <InputField label="Name / Headline" value={name} onChange={setName} placeholder="Enter name..." />
          <InputField label="Description" value={desc} onChange={setDesc} placeholder="Brief description..." />
          <div className="grid md:grid-cols-2 gap-4">
            <InputField label="URL" value={url} onChange={setUrl} placeholder="https://..." />
            <InputField label="Image URL" value={image} onChange={setImage} placeholder="https://..." />
          </div>
          {(type === 'Article' || type === 'BlogPosting') && (
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="Author" value={author} onChange={setAuthor} placeholder="Author name" />
              <InputField label="Date Published" value={datePublished} onChange={setDatePublished} placeholder="2024-01-15" type="date" />
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {faqItems.map((f, i) => (
            <div key={i} className="border border-gray-200 rounded-xl p-4 space-y-2">
              <InputField label={`Question ${i + 1}`} value={f.q} onChange={v => { const n = [...faqItems]; n[i].q = v; setFaqItems(n) }} placeholder="Enter question..." />
              <Textarea value={f.a} onChange={v => { const n = [...faqItems]; n[i].a = v; setFaqItems(n) }} placeholder="Enter answer..." rows={2} label={`Answer ${i + 1}`} />
            </div>
          ))}
          <button onClick={() => setFaqItems([...faqItems, { q: '', a: '' }])} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200">+ Add Question</button>
        </div>
      )}
      <ResultBox label="JSON-LD Schema" value={`<script type="application/ld+json">\n${buildSchema()}\n</script>`} language="json" />
    </ToolLayout>
  )
}
