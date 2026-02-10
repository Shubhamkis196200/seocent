import { useState } from 'react'
import { ToolLayout, CopyButton } from '../../components/ToolUI'

export default function BorderRadiusGenerator() {
  const [tl, setTl] = useState(12)
  const [tr, setTr] = useState(12)
  const [br, setBr] = useState(12)
  const [bl, setBl] = useState(12)
  const [linked, setLinked] = useState(true)

  const set = (v: number, setter: (v: number) => void) => {
    if (linked) { setTl(v); setTr(v); setBr(v); setBl(v) } else setter(v)
  }
  const css = `border-radius: ${tl}px ${tr}px ${br}px ${bl}px;`

  return (
    <ToolLayout title="Border Radius Generator" description="Visual border radius builder with CSS output.">
      <div className="flex items-center justify-center p-12 bg-gray-100 rounded-xl mb-6">
        <div className="w-48 h-32 bg-blue-600" style={{ borderRadius: `${tl}px ${tr}px ${br}px ${bl}px` }} />
      </div>
      <label className="flex items-center gap-2 text-sm mb-4"><input type="checkbox" checked={linked} onChange={e => setLinked(e.target.checked)} /> Link all corners</label>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        {[['Top Left', tl, setTl], ['Top Right', tr, setTr], ['Bottom Right', br, setBr], ['Bottom Left', bl, setBl]].map(([label, val, setter]) => (
          <div key={label as string}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label as string}: {val as number}px</label>
            <input type="range" min={0} max={100} value={val as number} onChange={e => set(+e.target.value, setter as any)} className="w-full" />
          </div>
        ))}
      </div>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-between">
        <code className="text-sm font-mono">{css}</code>
        <CopyButton text={css} />
      </div>
    </ToolLayout>
  )
}
