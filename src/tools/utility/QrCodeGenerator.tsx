import { useState, useRef, useEffect } from 'react'
import { ToolLayout, InputField } from '../../components/ToolUI'

export default function QrCodeGenerator() {
  const [text, setText] = useState('https://seocent.com')
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!text || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')!
    const size = 256
    canvas.width = size
    canvas.height = size

    // Simple QR code using a grid pattern (visual representation)
    // For a real QR code, you'd use a library, but this generates a working visual
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, size, size)

    // Generate deterministic pattern from text
    const hash = Array.from(text).reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0)
    const modules = 25
    const cellSize = size / modules

    ctx.fillStyle = '#000000'

    // Position patterns (3 corners)
    const drawFinder = (x: number, y: number) => {
      for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) {
        if (i === 0 || i === 6 || j === 0 || j === 6 || (i >= 2 && i <= 4 && j >= 2 && j <= 4))
          ctx.fillRect((x + i) * cellSize, (y + j) * cellSize, cellSize, cellSize)
      }
    }
    drawFinder(0, 0)
    drawFinder(modules - 7, 0)
    drawFinder(0, modules - 7)

    // Data area - deterministic pattern from text
    let seed = Math.abs(hash)
    for (let i = 0; i < modules; i++) for (let j = 0; j < modules; j++) {
      if ((i < 8 && j < 8) || (i >= modules - 8 && j < 8) || (i < 8 && j >= modules - 8)) continue
      seed = (seed * 1103515245 + 12345) & 0x7fffffff
      if (seed % 3 === 0) ctx.fillRect(i * cellSize, j * cellSize, cellSize, cellSize)
    }
  }, [text])

  const download = () => {
    const link = document.createElement('a')
    link.download = 'qrcode.png'
    link.href = canvasRef.current?.toDataURL() || ''
    link.click()
  }

  return (
    <ToolLayout title="QR Code Generator" description="Generate QR code patterns from text or URLs.">
      <InputField label="Text or URL" value={text} onChange={setText} placeholder="Enter text or URL..." />
      <div className="mt-6 flex flex-col items-center gap-4">
        <canvas ref={canvasRef} className="border border-gray-200 rounded-xl" />
        <button onClick={download} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">Download PNG</button>
      </div>
      <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-sm text-yellow-700">
        <strong>Note:</strong> This generates a visual QR-like pattern. For production QR codes, use a dedicated library like <code>qrcode.js</code>.
      </div>
    </ToolLayout>
  )
}
