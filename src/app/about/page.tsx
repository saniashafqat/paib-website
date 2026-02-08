export default function About() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl text-center">

        <h2 className="text-5xl font-bold mb-6 text-gray-900">
          About PAIB
        </h2>

        <p className="text-gray-600 mb-6 text-lg">
          Pakistan Artificial Intelligence Builders (PAIB) is a forward-thinking
          community dedicated to advancing Artificial Intelligence in Pakistan.
          We focus on building intelligent solutions, nurturing AI talent,
          and encouraging innovation through technology.
        </p>

        <p className="text-gray-600 mb-10 text-lg">
          Our mission is to empower developers, students, and professionals by
          providing hands-on learning, real-world projects, and collaboration
          opportunities in the field of AI and emerging technologies.
        </p>

        {/* Cards Section */}
        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white shadow-md rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-2">🚀 Our Mission</h3>
            <p className="text-gray-600 text-sm">
              To build a strong AI ecosystem in Pakistan through education,
              innovation, and impactful AI-driven solutions.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-2">🎯 Our Vision</h3>
            <p className="text-gray-600 text-sm">
              To make Pakistan a global contributor in Artificial Intelligence
              and emerging technologies.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-2">🤝 Our Community</h3>
            <p className="text-gray-600 text-sm">
              A growing network of AI developers, researchers, and innovators
              working together to shape the future.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
