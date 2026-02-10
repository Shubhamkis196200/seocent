import { ToolLayout } from '../../components/ToolUI'

export default function FaviconGeneratorGuide() {
  const sizes = [16, 32, 48, 64, 128, 180, 192, 512]
  return (
    <ToolLayout title="Favicon Generator Guide" description="Learn how to create favicons with all required sizes.">
      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
          <h2 className="text-lg font-bold text-gray-900">Required Favicon Sizes</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
            {sizes.map(s => (
              <div key={s} className="bg-white rounded-lg p-3 border border-blue-100 text-center">
                <div className="text-lg font-bold text-blue-600">{s}×{s}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {s === 16 ? 'Browser tab' : s === 32 ? 'Taskbar' : s === 48 ? 'Windows site' : s === 180 ? 'Apple Touch' : s === 192 ? 'Android' : s === 512 ? 'PWA Splash' : 'General'}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
          <h3 className="font-bold text-gray-900">HTML Code for Favicons</h3>
          <pre className="text-sm font-mono bg-white p-4 rounded-lg mt-3 overflow-x-auto">{`<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">`}</pre>
        </div>
        <h3 className="text-lg font-bold text-gray-900">Free Favicon Generators</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { name: 'RealFaviconGenerator', url: 'https://realfavicongenerator.net', desc: 'Most comprehensive favicon generator' },
            { name: 'Favicon.io', url: 'https://favicon.io', desc: 'Generate from text, image, or emoji' },
            { name: 'Favicon Generator', url: 'https://www.favicon-generator.org', desc: 'Simple upload and convert' },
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
