import { ToolLayout } from '../../components/ToolUI'

export default function GrammarCheckerTips() {
  return (
    <ToolLayout title="Grammar Checker Tips" description="Writing improvement suggestions and grammar checking resources.">
      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
          <h2 className="text-lg font-bold text-gray-900">Top Grammar Rules to Remember</h2>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            {[
              { rule: 'Subject-Verb Agreement', ex: '✅ The team works hard. ❌ The team work hard.' },
              { rule: 'Their/There/They\'re', ex: '✅ They\'re going to their house over there.' },
              { rule: 'Its vs It\'s', ex: '✅ It\'s a nice day. The dog wagged its tail.' },
              { rule: 'Who vs Whom', ex: '✅ Who is calling? To whom should I speak?' },
              { rule: 'Affect vs Effect', ex: '✅ The rain affects crops. The effect is visible.' },
              { rule: 'Comma Splices', ex: '❌ I ran, I fell. ✅ I ran, and I fell.' },
            ].map(r => (
              <div key={r.rule} className="bg-white rounded-lg p-3 border border-blue-100">
                <div className="font-semibold text-sm text-gray-900">{r.rule}</div>
                <div className="text-xs text-gray-500 mt-1">{r.ex}</div>
              </div>
            ))}
          </div>
        </div>
        <h3 className="text-lg font-bold text-gray-900">Free Grammar Tools</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { name: 'Grammarly', url: 'https://www.grammarly.com', desc: 'AI-powered writing assistant with free tier' },
            { name: 'LanguageTool', url: 'https://languagetool.org', desc: 'Open-source grammar, style, and spell checker' },
            { name: 'Hemingway Editor', url: 'https://hemingwayapp.com', desc: 'Highlights complex sentences and common errors' },
            { name: 'ProWritingAid', url: 'https://prowritingaid.com', desc: 'Comprehensive writing analysis tool' },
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
