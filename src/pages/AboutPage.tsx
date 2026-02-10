import SEO from '../components/SEO'

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <SEO title="About" description="Learn about SeoCent — a collection of 50+ free online SEO and web development tools." path="/about" />
      <h1 className="text-3xl font-bold text-gray-900 mb-6">About SEOCent</h1>
      <div className="prose max-w-none text-gray-600 space-y-4">
        <p>SEOCent is a free online platform offering 50+ tools for SEO professionals, content creators, and web developers. Our mission is to make professional-grade tools accessible to everyone — no signup, no payment, no limits.</p>
        <h2 className="text-xl font-bold text-gray-900">Why SEOCent?</h2>
        <ul className="space-y-2">
          <li><strong>100% Free</strong> — All tools are completely free to use</li>
          <li><strong>No Signup Required</strong> — Start using tools instantly</li>
          <li><strong>Client-Side Processing</strong> — Your data never leaves your browser</li>
          <li><strong>Fast & Modern</strong> — Built with modern web technologies</li>
        </ul>
        <h2 className="text-xl font-bold text-gray-900">Privacy</h2>
        <p>All tools run entirely in your browser. We don't send your data to any server, store it, or share it. Your content stays on your device.</p>
      </div>
    </div>
  )
}
