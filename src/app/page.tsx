import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">

      {/* Hero Image */}
      <Image
        src="/paib.jpg"
        alt="PAIB AI Community"
        width={300}
        height={300}
        className="mb-6 rounded-xl shadow-lg"
      />

      <h1 className="text-4xl font-bold mb-4">
        Pakistan Artificial Intelligence Builders
      </h1>

      <p className="max-w-2xl text-gray-600 mb-10">
        PAIB is a community focused on building AI solutions, empowering
        developers, and shaping the future of Artificial Intelligence in Pakistan.
      </p>

      <div className="flex gap-4">
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>
        <button className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-50 transition">
          Learn More
        </button>
      </div>

    </main>
  );
}
