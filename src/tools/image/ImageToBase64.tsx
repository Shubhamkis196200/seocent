import { useState } from 'react'
import { ToolLayout, ResultBox } from '../../components/ToolUI'

export default function ImageToBase64() {
  const [base64, setBase64] = useState('')
  const [info, setInfo] = useState('')

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setInfo(`${file.name} (${(file.size / 1024).toFixed(1)} KB)`)
    const reader = new FileReader()
    reader.onload = () => setBase64(reader.result as string)
    reader.readAsDataURL(file)
  }

  return (
    <ToolLayout title="Image to Base64" description="Upload an image and get its Base64 encoded string.">
      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
        <input type="file" accept="image/*" onChange={handleFile} className="text-sm" />
        {info && <p className="text-sm text-gray-500 mt-2">{info}</p>}
      </div>
      {base64 && (
        <>
          <div className="mt-4"><img src={base64} alt="Preview" className="max-h-48 rounded-lg border border-gray-200" /></div>
          <ResultBox label="Base64 Data URI" value={base64} />
        </>
      )}
    </ToolLayout>
  )
}
