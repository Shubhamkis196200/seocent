import SEO from '../components/SEO'

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <SEO title="Contact Us" description="Get in touch with the SeoCent team. Questions, suggestions, or tool requests welcome." path="/contact" />
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h1>
      <p className="text-gray-500 mb-8">Have a question, suggestion, or tool request? We'd love to hear from you.</p>
      <form onSubmit={e => { e.preventDefault(); alert('Message sent! (Demo)') }} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input type="text" required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
          <textarea rows={5} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-y" />
        </div>
        <button type="submit" className="px-6 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition">Send Message</button>
      </form>
    </div>
  )
}
