import { useState } from 'react'
import { ToolLayout, ResultBox } from '../../components/ToolUI'

const schemas: Record<string, any> = {
  Article: { '@type': 'Article', headline: '', author: { '@type': 'Person', name: '' }, datePublished: '', description: '' },
  FAQ: { '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'Question 1?', acceptedAnswer: { '@type': 'Answer', text: 'Answer 1' } }] },
  HowTo: { '@type': 'HowTo', name: '', step: [{ '@type': 'HowToStep', text: 'Step 1' }] },
  Product: { '@type': 'Product', name: '', description: '', offers: { '@type': 'Offer', price: '', priceCurrency: 'USD' } },
  LocalBusiness: { '@type': 'LocalBusiness', name: '', address: { '@type': 'PostalAddress', streetAddress: '', addressLocality: '', addressRegion: '', postalCode: '' }, telephone: '' },
  Event: { '@type': 'Event', name: '', startDate: '', location: { '@type': 'Place', name: '' } },
  Recipe: { '@type': 'Recipe', name: '', prepTime: 'PT30M', cookTime: 'PT1H', recipeIngredient: ['Ingredient 1'], recipeInstructions: [{ '@type': 'HowToStep', text: 'Step 1' }] },
  Video: { '@type': 'VideoObject', name: '', description: '', thumbnailUrl: '', uploadDate: '' },
}

export default function SchemaMarkupGenerator() {
  const [type, setType] = useState('Article')
  const [json, setJson] = useState(JSON.stringify({ '@context': 'https://schema.org', ...schemas[type] }, null, 2))

  const handleTypeChange = (t: string) => {
    setType(t)
    setJson(JSON.stringify({ '@context': 'https://schema.org', ...schemas[t] }, null, 2))
  }

  return (
    <ToolLayout title="Schema Markup Generator" description="Generate JSON-LD structured data for Article, FAQ, HowTo, Product, and more.">
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Schema Type</label>
        <div className="flex flex-wrap gap-2">
          {Object.keys(schemas).map(t => (
            <button key={t} onClick={() => handleTypeChange(t)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${type === t ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>{t}</button>
          ))}
        </div>
      </div>
      <textarea value={json} onChange={e => setJson(e.target.value)} rows={15} className="w-full border border-gray-300 rounded-xl p-4 text-sm font-mono focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
      <ResultBox label="Embed this in your HTML <head>" value={`<script type="application/ld+json">\n${json}\n</script>`} />
    </ToolLayout>
  )
}
