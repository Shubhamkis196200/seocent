import { useState, useMemo } from 'react'
import { ToolLayout, Textarea, StatCard } from '../../components/ToolUI'

export default function CharacterCounter() {
  const [text, setText] = useState('')

  const stats = useMemo(() => {
    const letters = (text.match(/[a-zA-Z]/g) || []).length
    const digits = (text.match(/\d/g) || []).length
    const spaces = (text.match(/\s/g) || []).length
    const special = text.length - letters - digits - spaces
    const lines = text ? text.split('\n').length : 0
    return { total: text.length, noSpaces: text.replace(/\s/g, '').length, letters, digits, spaces, special, lines }
  }, [text])

  return (
    <ToolLayout
      title="Character Counter"
      description="Count characters, letters, digits, spaces, and special characters in your text. Perfect for social media limits."
      faqItems={[
        { q: 'What counts as a special character?', a: 'Any character that is not a letter (a-z), digit (0-9), or whitespace is counted as special.' },
        { q: 'What are common character limits?', a: 'Twitter/X: 280 chars, Meta description: 155 chars, SMS: 160 chars, Instagram bio: 150 chars.' },
      ]}
    >
      <Textarea value={text} onChange={setText} placeholder="Type or paste text to count characters..." rows={8} />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="Total Characters" value={stats.total} />
        <StatCard label="Without Spaces" value={stats.noSpaces} />
        <StatCard label="Letters" value={stats.letters} />
        <StatCard label="Digits" value={stats.digits} />
        <StatCard label="Spaces" value={stats.spaces} />
        <StatCard label="Special" value={stats.special} />
        <StatCard label="Lines" value={stats.lines} />
        <StatCard label="Words" value={text.trim() ? text.trim().split(/\s+/).length : 0} />
      </div>
      {/* Character limit indicators */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-700">Character Limits</h3>
        {[
          { label: 'Twitter/X Post', max: 280 },
          { label: 'Meta Description', max: 155 },
          { label: 'Google Title Tag', max: 60 },
          { label: 'SMS Message', max: 160 },
        ].map(l => (
          <div key={l.label} className="flex items-center gap-3">
            <span className="text-xs text-gray-500 w-32">{l.label}</span>
            <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className={`h-2 rounded-full transition-all ${stats.total > l.max ? 'bg-red-500' : stats.total > l.max * 0.8 ? 'bg-yellow-500' : 'bg-green-500'}`}
                style={{ width: `${Math.min(100, (stats.total / l.max) * 100)}%` }}
              />
            </div>
            <span className={`text-xs font-mono ${stats.total > l.max ? 'text-red-600' : 'text-gray-500'}`}>{stats.total}/{l.max}</span>
          </div>
        ))}
      </div>
    </ToolLayout>
  )
}
