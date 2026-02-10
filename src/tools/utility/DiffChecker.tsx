import { useState, useMemo } from 'react'
import { ToolLayout, Textarea } from '../../components/ToolUI'

export default function DiffChecker() {
  const [textA, setTextA] = useState('')
  const [textB, setTextB] = useState('')

  const diff = useMemo(() => {
    const linesA = textA.split('\n')
    const linesB = textB.split('\n')
    const maxLen = Math.max(linesA.length, linesB.length)
    const result: { lineNum: number; a: string; b: string; type: 'same' | 'changed' | 'added' | 'removed' }[] = []
    for (let i = 0; i < maxLen; i++) {
      const a = linesA[i] ?? undefined
      const b = linesB[i] ?? undefined
      if (a === b) result.push({ lineNum: i + 1, a: a || '', b: b || '', type: 'same' })
      else if (a === undefined) result.push({ lineNum: i + 1, a: '', b: b!, type: 'added' })
      else if (b === undefined) result.push({ lineNum: i + 1, a, b: '', type: 'removed' })
      else result.push({ lineNum: i + 1, a, b, type: 'changed' })
    }
    return result
  }, [textA, textB])

  const stats = {
    same: diff.filter(d => d.type === 'same').length,
    changed: diff.filter(d => d.type === 'changed').length,
    added: diff.filter(d => d.type === 'added').length,
    removed: diff.filter(d => d.type === 'removed').length,
  }

  const colors = { same: '', changed: 'bg-yellow-50', added: 'bg-green-50', removed: 'bg-red-50' }

  return (
    <ToolLayout title="Diff Checker" description="Compare two texts side by side and see the differences highlighted. Find additions, removals, and changes."
      faqItems={[
        { q: 'How does the comparison work?', a: 'Lines are compared one-by-one. Matching lines are unmarked, differences are highlighted by type.' },
        { q: 'Can I compare code?', a: 'Yes! This works for any text including code, articles, configs, and more.' },
      ]}
    >
      <div className="grid md:grid-cols-2 gap-4">
        <Textarea value={textA} onChange={setTextA} placeholder="Original text..." rows={10} label="Original" />
        <Textarea value={textB} onChange={setTextB} placeholder="Modified text..." rows={10} label="Modified" />
      </div>
      {(textA || textB) && (
        <>
          <div className="flex gap-4 text-xs">
            <span className="text-gray-500">Same: {stats.same}</span>
            <span className="text-yellow-600">Changed: {stats.changed}</span>
            <span className="text-green-600">Added: {stats.added}</span>
            <span className="text-red-600">Removed: {stats.removed}</span>
          </div>
          <div className="border border-gray-200 rounded-xl overflow-hidden max-h-96 overflow-y-auto">
            <table className="w-full text-sm font-mono">
              <tbody>
                {diff.map((d, i) => (
                  <tr key={i} className={colors[d.type]}>
                    <td className="px-2 py-1 text-gray-400 text-right w-8 border-r border-gray-100">{d.lineNum}</td>
                    <td className="px-3 py-1 border-r border-gray-100 whitespace-pre-wrap">{d.a || <span className="text-gray-300">—</span>}</td>
                    <td className="px-3 py-1 whitespace-pre-wrap">{d.b || <span className="text-gray-300">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </ToolLayout>
  )
}
