import { useState } from 'react'
import { ToolLayout, InputField } from '../../components/ToolUI'

export default function SerpPreview() {
  const [title, setTitle] = useState('My Page Title — SEOCent')
  const [url, setUrl] = useState('https://seocent.com/tools/serp-preview')
  const [desc, setDesc] = useState('This is a preview of how your page will appear in Google search results. Edit the fields to see changes in real-time.')

  return (
    <ToolLayout title="SERP Preview Tool" description="See exactly how your page will appear in Google search results.">
      <div className="space-y-1">
        <InputField label="Title Tag" value={title} onChange={setTitle} placeholder="Page title" />
        <div className="text-xs text-gray-400">{title.length}/60 characters {title.length > 60 && '⚠️ Too long'}</div>
        <InputField label="URL" value={url} onChange={setUrl} placeholder="https://example.com/page" />
        <InputField label="Meta Description" value={desc} onChange={setDesc} placeholder="Page description" />
        <div className="text-xs text-gray-400">{desc.length}/160 characters {desc.length > 160 && '⚠️ Too long'}</div>
      </div>
      <div className="mt-6 p-6 bg-white border border-gray-200 rounded-xl">
        <p className="text-sm text-gray-400 mb-4">Google Search Preview:</p>
        <div className="max-w-2xl">
          <div className="text-sm text-green-700 truncate">{url || 'https://example.com'}</div>
          <div className="text-xl text-blue-700 hover:underline cursor-pointer leading-tight mt-0.5">{title.slice(0, 60) || 'Page Title'}{title.length > 60 ? '...' : ''}</div>
          <div className="text-sm text-gray-600 mt-1 line-clamp-2">{desc.slice(0, 160) || 'No description provided.'}{desc.length > 160 ? '...' : ''}</div>
        </div>
      </div>
    </ToolLayout>
  )
}
