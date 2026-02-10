import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">SC</span>
          </div>
          <span className="text-xl font-bold text-gray-900">SEOCent</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-blue-600">Tools</Link>
          <Link to="/categories" className="hover:text-blue-600">Categories</Link>
          <Link to="/blog" className="hover:text-blue-600">Blog</Link>
          <Link to="/about" className="hover:text-blue-600">About</Link>
        </nav>
      </div>
    </header>
  )
}
