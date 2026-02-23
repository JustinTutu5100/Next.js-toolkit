import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">

      {/* 🔥 Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-20">
        <h1 className="text-5xl font-extrabold mb-6">
          AI Learning Toolkit
        </h1>

        <p className="max-w-2xl text-lg text-gray-600 mb-8">
          A beginner-friendly digital dojo where developers learn new technologies
          step by step using the power of generative AI prompts.
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <Link
            href="/demo"
            className="px-8 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
          >
            View Live Demo
          </Link>

          <Link
            href="/toolkit"
            className="px-8 py-3 border border-indigo-600 text-indigo-600 rounded-full hover:bg-indigo-50 transition"
          >
            Start Learning
          </Link>
        </div>
      </section>

      {/* 🧠 How It Works */}
      <section className="max-w-5xl mx-auto px-6 pb-16 text-center">
        <h2 className="text-3xl font-bold mb-6">How This Toolkit Helps You Learn</h2>

        <p className="text-gray-600">
          Each section of this project shows how AI was used to understand concepts,
          build real features, and document the learning journey — so you can follow
          the same path from zero to confidence.
        </p>
      </section>

      {/* 🧭 Navigation Cards */}
      <section className="max-w-6xl mx-auto px-6 pb-20 grid gap-6 md:grid-cols-3">

        <Link href="/demo" className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">🧪 Demo</h3>
          <p className="text-gray-600">
            See a real feature built using AI guidance and understand what was learned.
          </p>
        </Link>

        <Link href="/prompts" className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">🧠 Prompts</h3>
          <p className="text-gray-600">
            Explore the exact prompts used and the knowledge gained from each step.
          </p>
        </Link>

        <Link href="/toolkit" className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">🧰 Toolkit</h3>
          <p className="text-gray-600">
            Follow a structured beginner roadmap to start learning from scratch.
          </p>
        </Link>

      </section>

    </div>
  );
}