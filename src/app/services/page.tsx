export default function Services() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-5xl text-center">

        <h2 className="text-4xl font-bold mb-6">
          Our Services
        </h2>

        <p className="text-gray-600 mb-12 text-lg max-w-3xl mx-auto">
          At Pakistan Artificial Intelligence Builders (PAIB), we provide
          cutting-edge AI services and training programs to empower
          individuals, startups, and organizations.
        </p>

        {/* Services Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">🤖 AI Solutions</h3>
            <p className="text-gray-600 text-sm">
              Custom AI and machine learning solutions tailored to solve
              real-world business problems.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">💻 Web & AI Apps</h3>
            <p className="text-gray-600 text-sm">
              Development of modern web applications integrated with
              Artificial Intelligence technologies.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">📊 Data Science</h3>
            <p className="text-gray-600 text-sm">
              Data analysis, visualization, and predictive modeling
              to drive smart decision-making.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">🎓 AI Training</h3>
            <p className="text-gray-600 text-sm">
              Hands-on workshops, bootcamps, and mentorship programs
              for students and professionals.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">🧠 Research & Innovation</h3>
            <p className="text-gray-600 text-sm">
              AI research, experimentation, and innovation to build
              future-ready intelligent systems.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">🤝 Community Building</h3>
            <p className="text-gray-600 text-sm">
              Building a strong AI community through events, hackathons,
              and collaborative projects.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
