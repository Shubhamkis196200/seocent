import { Link } from 'react-router-dom'
import { tools, categories } from '../data/tools'
import { FileText, Type, Code, Image, Wrench } from 'lucide-react'
import SEO from '../components/SEO'

const iconMap: Record<string, any> = { FileText, Type, Code, Image, Wrench }
const colorMap: Record<string, string> = { 'text-content': 'bg-blue-50 border-blue-200', 'seo-analysis': 'bg-green-50 border-green-200', 'developer': 'bg-purple-50 border-purple-200', 'image-media': 'bg-red-50 border-red-200', 'utility': 'bg-amber-50 border-amber-200' }

export default function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <SEO title="SEO Tool Categories" description="Browse 50+ free SEO tools by category: text & content, SEO analysis, developer tools, image & media, and utility tools." path="/categories" />
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Tool Categories</h1>
      <div className="space-y-10">
        {categories.map(c => {
          const catTools = tools.filter(t => t.categorySlug === c.slug)
          const Icon = iconMap[c.icon]
          return (
            <div key={c.slug} className={`border rounded-2xl p-6 ${colorMap[c.slug]}`}>
              <div className="flex items-center gap-3 mb-4">
                {Icon && <Icon size={22} />}
                <h2 className="text-xl font-bold text-gray-900">{c.name}</h2>
                <span className="text-sm text-gray-500">({catTools.length} tools)</span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {catTools.map(t => (
                  <Link key={t.slug} to={`/tools/${t.slug}`} className="bg-white rounded-xl p-3 hover:shadow-md transition border border-gray-100">
                    <div className="font-medium text-sm text-gray-900 hover:text-blue-600">{t.name}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{t.description}</div>
                  </Link>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
