import { useState } from 'react'
import { ToolLayout, CopyButton } from '../../components/ToolUI'

export default function FlexboxGenerator() {
  const [dir, setDir] = useState('row')
  const [justify, setJustify] = useState('center')
  const [align, setAlign] = useState('center')
  const [wrap, setWrap] = useState('nowrap')
  const [gap, setGap] = useState(8)
  const [items, setItems] = useState(4)

  const css = `display: flex;\nflex-direction: ${dir};\njustify-content: ${justify};\nalign-items: ${align};\nflex-wrap: ${wrap};\ngap: ${gap}px;`

  return (
    <ToolLayout title="CSS Flexbox Generator" description="Visual flexbox layout builder with code output.">
      <div className="p-6 bg-gray-100 rounded-xl mb-6 min-h-[200px] flex" style={{ flexDirection: dir as any, justifyContent: justify, alignItems: align, flexWrap: wrap as any, gap }}>
        {Array.from({ length: items }, (_, i) => (
          <div key={i} className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">{i + 1}</div>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Direction</label>
          <select value={dir} onChange={e => setDir(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
            {['row', 'row-reverse', 'column', 'column-reverse'].map(v => <option key={v}>{v}</option>)}
          </select></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Justify Content</label>
          <select value={justify} onChange={e => setJustify(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
            {['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'].map(v => <option key={v}>{v}</option>)}
          </select></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Align Items</label>
          <select value={align} onChange={e => setAlign(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
            {['flex-start', 'center', 'flex-end', 'stretch', 'baseline'].map(v => <option key={v}>{v}</option>)}
          </select></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Wrap</label>
          <select value={wrap} onChange={e => setWrap(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
            {['nowrap', 'wrap', 'wrap-reverse'].map(v => <option key={v}>{v}</option>)}
          </select></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Gap: {gap}px</label>
          <input type="range" min={0} max={32} value={gap} onChange={e => setGap(+e.target.value)} className="w-full" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Items: {items}</label>
          <input type="range" min={1} max={8} value={items} onChange={e => setItems(+e.target.value)} className="w-full" /></div>
      </div>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <div className="flex items-center justify-between mb-2"><span className="text-sm font-medium text-gray-700">CSS Code</span><CopyButton text={css} /></div>
        <pre className="text-sm font-mono text-gray-800">{css}</pre>
      </div>
    </ToolLayout>
  )
}
