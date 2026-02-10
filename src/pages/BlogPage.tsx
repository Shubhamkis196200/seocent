
import SEO from '../components/SEO'

const posts = [
  { slug: 'seo-basics', title: '10 SEO Basics Every Website Needs', excerpt: 'Learn the fundamental SEO practices that every website should implement to rank higher in search engines.', date: 'Feb 10, 2026' },
  { slug: 'meta-tags-guide', title: 'Complete Guide to HTML Meta Tags for SEO', excerpt: 'Understanding meta tags and how to use them effectively for search engine optimization.', date: 'Feb 8, 2026' },
  { slug: 'schema-markup', title: 'Schema Markup: A Beginner\'s Guide', excerpt: 'Learn how structured data helps search engines understand your content and display rich results.', date: 'Feb 5, 2026' },
  { slug: 'page-speed', title: 'How Page Speed Affects Your SEO Rankings', excerpt: 'Discover why page speed matters and actionable tips to improve your website loading time.', date: 'Feb 1, 2026' },
]

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <SEO title="SEO Tips & Blog" description="SEO tips, guides, and best practices to help you rank higher in search engines." path="/blog" />
      <h1 className="text-3xl font-bold text-gray-900 mb-8">SEO Tips & Blog</h1>
      <div className="space-y-6">
        {posts.map(p => (
          <article key={p.slug} className="bg-white border border-gray-200 rounded-xl p-6 hover:border-blue-300 transition">
            <div className="text-xs text-gray-400 mb-2">{p.date}</div>
            <h2 className="text-xl font-bold text-gray-900 hover:text-blue-600">{p.title}</h2>
            <p className="text-sm text-gray-500 mt-2">{p.excerpt}</p>
            <div className="mt-3 text-sm text-blue-600 font-medium">Read more →</div>
          </article>
        ))}
      </div>
    </div>
  )
}
