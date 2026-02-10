import { useState } from 'react'
import { Link } from 'react-router-dom'
import { tools, categories } from '../data/tools'
import { Search, FileText, Type, Code, Image, Wrench } from 'lucide-react'
import SEO from '../components/SEO'

const iconMap: Record<string, any> = { FileText, Type, Code, Image, Wrench }
const colorMap: Record<string, string> = { 'text-content': 'bg-blue-100 text-blue-600', 'seo-analysis': 'bg-green-100 text-green-600', 'developer': 'bg-purple-100 text-purple-600', 'image-media': 'bg-red-100 text-red-600', 'utility': 'bg-amber-100 text-amber-600' }

export default function HomePage() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const filtered = tools.filter(t =>
    (!search || t.name.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase())) &&
    (!activeCategory || t.categorySlug === activeCategory)
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <SEO title="SeoCent" description="50+ free online SEO tools: word counter, meta tag generator, JSON formatter, password generator and more. No signup required." path="/" />
      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">50+ Free SEO Tools</h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">Professional-grade tools for content creators, developers, and marketers. No signup required.</p>
        <div className="mt-6 max-w-xl mx-auto relative">
          <Search className="absolute left-4 top-3.5 text-gray-400" size={18} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tools..." className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        <button onClick={() => setActiveCategory(null)} className={`px-4 py-2 rounded-xl text-sm font-medium transition ${!activeCategory ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>All Tools</button>
        {categories.map(c => (
          <button key={c.slug} onClick={() => setActiveCategory(activeCategory === c.slug ? null : c.slug)} className={`px-4 py-2 rounded-xl text-sm font-medium transition ${activeCategory === c.slug ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>{c.name}</button>
        ))}
      </div>

      {/* Tool Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(t => (
          <Link key={t.slug} to={`/tools/${t.slug}`} className="group bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-md transition">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${colorMap[t.categorySlug] || 'bg-gray-100'}`}>
              {(() => { const Icon = iconMap[categories.find(c => c.slug === t.categorySlug)?.icon || 'Wrench']; return Icon ? <Icon size={18} /> : null })()}
            </div>
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition">{t.name}</h3>
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">{t.description}</p>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && <p className="text-center text-gray-400 py-12">No tools found matching "{search}"</p>}

      {/* Stats */}
      <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto">
        {[['50+', 'Free Tools'], ['5', 'Categories'], ['0', 'Cost']].map(([n, l]) => (
          <div key={l} className="text-center">
            <div className="text-3xl font-bold text-blue-600">{n}</div>
            <div className="text-sm text-gray-500">{l}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
