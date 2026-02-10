import { ToolLayout } from '../../components/ToolUI'

export default function PlagiarismCheckerGuide() {
  return (
    <ToolLayout title="Plagiarism Checker Guide" description="Learn how to check for plagiarism and explore free alternatives.">
      <div className="prose max-w-none">
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mt-0">How to Check for Plagiarism</h2>
          <ol className="text-sm text-gray-700 space-y-2">
            <li><strong>Copy your text</strong> — Select the content you want to check.</li>
            <li><strong>Use a plagiarism tool</strong> — Paste into one of the free tools below.</li>
            <li><strong>Review results</strong> — Check highlighted sections and sources.</li>
            <li><strong>Rewrite flagged content</strong> — Paraphrase or properly cite sources.</li>
          </ol>
        </div>
        <h3 className="text-lg font-bold text-gray-900">Free Plagiarism Checking Tools</h3>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          {[
            { name: 'DupliChecker', url: 'https://www.duplichecker.com', desc: 'Free plagiarism checker with 1000 word limit per search' },
            { name: 'Grammarly', url: 'https://www.grammarly.com', desc: 'Grammar + plagiarism checking (premium feature)' },
            { name: 'Quetext', url: 'https://www.quetext.com', desc: 'DeepSearch technology for thorough plagiarism detection' },
            { name: 'SmallSEOTools', url: 'https://smallseotools.com/plagiarism-checker/', desc: 'Free online plagiarism checker with percentage score' },
            { name: 'PaperRater', url: 'https://www.paperrater.com', desc: 'Free plagiarism detection for students and writers' },
            { name: 'Copyscape', url: 'https://www.copyscape.com', desc: 'Industry standard for web content plagiarism' },
          ].map(t => (
            <a key={t.name} href={t.url} target="_blank" rel="noopener noreferrer" className="block bg-white border border-gray-200 rounded-xl p-4 hover:border-blue-300 transition no-underline">
              <div className="font-semibold text-blue-600">{t.name}</div>
              <div className="text-sm text-gray-500 mt-1">{t.desc}</div>
            </a>
          ))}
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mt-6">
          <h3 className="text-sm font-bold text-yellow-800 mt-0">💡 Tips to Avoid Plagiarism</h3>
          <ul className="text-sm text-yellow-700 mt-2 space-y-1">
            <li>Always cite your sources properly</li>
            <li>Use quotation marks for direct quotes</li>
            <li>Paraphrase and add your own perspective</li>
            <li>Use multiple sources to build your argument</li>
            <li>Run a plagiarism check before publishing</li>
          </ul>
        </div>
      </div>
    </ToolLayout>
  )
}
