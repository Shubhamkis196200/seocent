import { useState } from 'react'
import { ToolLayout, Textarea } from '../../components/ToolUI'

export default function CharacterCounter() {
  const [text, setText] = useState('')
  const total = text.length
  const noSpaces = text.replace(/\s/g, '').length
  const letters = (text.match(/[a-zA-Z]/g) || []).length
  const digits = (text.match(/\d/g) || []).length
  const special = total - letters - digits - (text.match(/\s/g) || []).length

  return (
    <ToolLayout title="Character Counter" description="Count characters with/without spaces, letters, digits, and special characters.">
      <Textarea value={text} onChange={setText} placeholder="Type or paste text..." rows={6} />
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
        {[['Total', total], ['No Spaces', noSpaces], ['Letters', letters], ['Digits', digits], ['Special', special]].map(([l, v]) => (
          <div key={l as string} className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{v}</div>
            <div className="text-xs text-gray-500 mt-1">{l}</div>
          </div>
        ))}
      </div>
    </ToolLayout>
  )
}
