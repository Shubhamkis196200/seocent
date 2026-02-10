import { useState } from 'react'
import { ToolLayout, InputField } from '../../components/ToolUI'

export default function SerpPreview() {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [desc, setDesc] = useState('')

  const displayTitle = title || 'Page Title — Your Site'
  const displayUrl = url || 'https://example.com/page'
  const displayDesc = desc || 'This is the meta description that will appear in Google search results. Keep it between 120-155 characters for best results.'

  return (
    <ToolLayout
      title="SERP Preview Tool"
      description="See exactly how your page will appear in Google search results. Optimize your title and meta description for better CTR."
      faqItems={[
        { q: 'What is SERP?', a: 'SERP stands for Search Engine Results Page — the page you see after searching on Google or other search engines.' },
        { q: 'What is the ideal title tag length?', a: 'Keep titles under 60 characters. Google typically displays the first 50-60 characters.' },
        { q: 'What is the ideal meta description length?', a: 'Aim for 120-155 characters. Google truncates longer descriptions with an ellipsis.' },
      ]}
    >
      <div className="space-y-4">
        <InputField label="Page Title" value={title} onChange={setTitle} placeholder="Your Page Title" />
        <p className={`text-xs ${title.length > 60 ? 'text-red-500' : 'text-gray-400'}`}>{title.length}/60 characters</p>
        <InputField label="URL" value={url} onChange={setUrl} placeholder="https://example.com/page" />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
          <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Your meta description..." rows={3} className="w-full border border-gray-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-y" />
          <p className={`text-xs mt-1 ${desc.length > 155 ? 'text-red-500' : desc.length > 120 ? 'text-yellow-600' : 'text-gray-400'}`}>{desc.length}/155 characters</p>
        </div>
      </div>

      {/* Google Preview */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mt-2">
        <h3 className="text-xs font-medium text-gray-400 uppercase mb-4">Google Desktop Preview</h3>
        <div className="max-w-xl">
          <div className="text-xs text-gray-600 mb-1 truncate">{displayUrl}</div>
          <div className="text-xl text-blue-700 hover:underline cursor-pointer leading-tight truncate">{displayTitle.slice(0, 60)}{title.length > 60 ? '...' : ''}</div>
          <div className="text-sm text-gray-600 mt-1 line-clamp-2">{displayDesc.slice(0, 155)}{desc.length > 155 ? '...' : ''}</div>
        </div>
      </div>

      {/* Mobile Preview */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h3 className="text-xs font-medium text-gray-400 uppercase mb-4">Google Mobile Preview</h3>
        <div className="max-w-sm">
          <div className="text-xs text-gray-600 mb-1 truncate">{displayUrl}</div>
          <div className="text-base text-blue-700 hover:underline cursor-pointer leading-tight">{displayTitle.slice(0, 55)}{title.length > 55 ? '...' : ''}</div>
          <div className="text-sm text-gray-600 mt-1 line-clamp-2">{displayDesc.slice(0, 120)}{desc.length > 120 ? '...' : ''}</div>
        </div>
      </div>
    </ToolLayout>
  )
}
