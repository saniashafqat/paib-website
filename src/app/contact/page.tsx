export default function Contact() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">

        <h2 className="text-4xl font-bold mb-4 text-gray-900">
          Contact Us
        </h2>

        <p className="text-gray-600 mb-8 text-lg">
          Have questions or want to collaborate? Reach out to Pakistan Artificial Intelligence Builders (PAIB). We’d love to hear from you!
        </p>

        {/* Contact Form */}
        <form className="bg-white shadow-lg rounded-xl p-8 space-y-5">
          
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <button className="w-full bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Send Message
          </button>

        </form>

        <p className="text-gray-500 mt-6 text-sm">
          © {new Date().getFullYear()} PAIB – Pakistan Artificial Intelligence Builders
        </p>

      </div>
    </div>
  );
}
