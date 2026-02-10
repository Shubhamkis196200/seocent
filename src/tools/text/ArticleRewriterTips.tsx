import { ToolLayout } from '../../components/ToolUI'

export default function ArticleRewriterTips() {
  return (
    <ToolLayout title="Article Rewriter Tips" description="Paraphrasing techniques and article rewriting guide.">
      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
          <h2 className="text-lg font-bold text-gray-900">Effective Paraphrasing Techniques</h2>
          <ol className="mt-3 space-y-3 text-sm text-gray-700">
            <li><strong>1. Change sentence structure</strong> — Rearrange the order of clauses and phrases.</li>
            <li><strong>2. Use synonyms</strong> — Replace words with appropriate alternatives.</li>
            <li><strong>3. Change voice</strong> — Convert active to passive or vice versa.</li>
            <li><strong>4. Break or combine sentences</strong> — Split long sentences or merge short ones.</li>
            <li><strong>5. Add your perspective</strong> — Include your own analysis and insights.</li>
            <li><strong>6. Change the order of ideas</strong> — Present information in a different sequence.</li>
          </ol>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <h3 className="text-sm font-bold text-green-800">✅ Good Rewriting Example</h3>
          <p className="text-sm text-green-700 mt-2"><strong>Original:</strong> "The quick brown fox jumps over the lazy dog."</p>
          <p className="text-sm text-green-700"><strong>Rewritten:</strong> "A swift, brown-coated fox leaps across a resting canine."</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <h3 className="text-sm font-bold text-red-800">❌ Bad Rewriting (Spinning)</h3>
          <p className="text-sm text-red-700 mt-2">Simply swapping words with synonyms without understanding context leads to unnatural, low-quality content that search engines can detect.</p>
        </div>
        <h3 className="text-lg font-bold text-gray-900">Free Paraphrasing Tools</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { name: 'QuillBot', url: 'https://quillbot.com', desc: 'AI paraphrasing with multiple modes' },
            { name: 'Wordtune', url: 'https://www.wordtune.com', desc: 'AI-powered rewriting suggestions' },
            { name: 'Paraphraser.io', url: 'https://www.paraphraser.io', desc: 'Free online paraphrasing tool' },
            { name: 'Spinbot', url: 'https://spinbot.com', desc: 'Simple article spinner (use carefully)' },
          ].map(t => (
            <a key={t.name} href={t.url} target="_blank" rel="noopener noreferrer" className="block bg-white border border-gray-200 rounded-xl p-4 hover:border-blue-300 transition">
              <div className="font-semibold text-blue-600">{t.name}</div>
              <div className="text-sm text-gray-500 mt-1">{t.desc}</div>
            </a>
          ))}
        </div>
      </div>
    </ToolLayout>
  )
}
