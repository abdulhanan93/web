// src/app/contact/page.tsx
export default function ContactPage() {
  return (
    <div className="min-h-screen p-10 bg-gray-50">
      <h1 className="text-3xl font-bold text-center mb-20">Contact Us</h1>
      <div className="max-w-xl mx-auto bg-white shadow-md rounded-md p-6">
        <form className="space-y-6">
          <div>
            <label className="block text-big font-medium mb-20">Name</label>
            <input type="text" className="w-full border border-gray-300 p-10 rounded" placeholder="Your name" />
          </div>
          <div>
            <label className="block text-big font-medium mb-20">Email</label>
            <input type="email" className="w-full  border-gray-300 p-10 rounded" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-big font-medium mb-20">Message</label>
            <textarea rows={4} className="w-full  border-gray-300 p-10 rounded" placeholder="Your message..."></textarea>
          </div>
          <button type="submit" className="bg-blue-600 text-white px-4 py-10 rounded hover:bg-blue-700">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
