import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">SC</span>
              </div>
              <span className="font-bold text-gray-900">SEOCent</span>
            </div>
            <p className="text-sm text-gray-500">50+ free online SEO & developer tools. No signup required.</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 text-sm">Categories</h4>
            <div className="flex flex-col gap-1.5 text-sm text-gray-500">
              <Link to="/category/text-content" className="hover:text-blue-600">Text & Content</Link>
              <Link to="/category/seo-analysis" className="hover:text-blue-600">SEO Analysis</Link>
              <Link to="/category/developer" className="hover:text-blue-600">Developer Tools</Link>
              <Link to="/category/image-media" className="hover:text-blue-600">Image & Media</Link>
              <Link to="/category/utility" className="hover:text-blue-600">Utility & Misc</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 text-sm">Popular Tools</h4>
            <div className="flex flex-col gap-1.5 text-sm text-gray-500">
              <Link to="/tools/word-counter" className="hover:text-blue-600">Word Counter</Link>
              <Link to="/tools/meta-tag-generator" className="hover:text-blue-600">Meta Tag Generator</Link>
              <Link to="/tools/json-formatter" className="hover:text-blue-600">JSON Formatter</Link>
              <Link to="/tools/password-generator" className="hover:text-blue-600">Password Generator</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 text-sm">Links</h4>
            <div className="flex flex-col gap-1.5 text-sm text-gray-500">
              <Link to="/about" className="hover:text-blue-600">About</Link>
              <Link to="/contact" className="hover:text-blue-600">Contact</Link>
              <Link to="/blog" className="hover:text-blue-600">Blog</Link>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-200 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} SEOCent. All tools are free to use.
        </div>
      </div>
    </footer>
  )
}
