export default function Contact() {
  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center justify-center px-6 py-16">
      <h2 className="text-4xl font-bold mb-10 text-gray-800">Get in Touch</h2>
      <form className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md flex flex-col gap-5">
        <input type="text" placeholder="Your Name" className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>
        <input type="email" placeholder="Your Email" className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>
        <textarea placeholder="Your Message" className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"></textarea>
        <button type="submit" className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold shadow-md hover:shadow-lg transform hover:scale-105">
          Send Message
        </button>
      </form>
    </div>
  );
}