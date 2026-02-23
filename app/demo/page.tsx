export default function DemoPage() {
  const demos = [
    {
      id: "github-card",
      name: "GitHub Profile Card",
      concepts: ["Next.js", "Tailwind", "Routing"],
      prompt: 'Generate a GitHub profile card component using Next.js and Tailwind',
      learned: ["File-based routing", "Component structure", "Styling with Tailwind"],
    },
    {
      id: "navbar",
      name: "Navbar Component",
      concepts: ["Next.js", "Layouts", "Navigation"],
      prompt: 'Create a reusable Navbar component in Next.js',
      learned: ["Shared layouts", "Navigation with Link", "Responsive design"],
    },
    {
      id: "footer",
      name: "Footer Component",
      concepts: ["Next.js", "Layouts", "Styling"],
      prompt: 'Create a Footer component styled with Tailwind in Next.js',
      learned: ["Shared layouts", "Tailwind styling", "Reusable components"],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 px-6 py-16">
      <h1 className="text-4xl font-bold text-center mb-6">Live Demo Hub</h1>
      <p className="text-center text-gray-700 max-w-2xl mx-auto mb-12">
        Below are practical components built from AI prompts. Each section shows the prompt, what was learned, and key concepts.
      </p>

      <div className="flex flex-col gap-12">
        {demos.map((demo) => (
          <section
            key={demo.id}
            id={demo.id}
            className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition"
          >
            <h2 className="text-2xl font-semibold mb-2">{demo.name}</h2>
            
            {/* Concepts */}
            <div className="flex flex-wrap gap-2 mb-4">
              {demo.concepts.map((concept, idx) => (
                <span
                  key={idx}
                  className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {concept}
                </span>
              ))}
            </div>

            {/* AI Prompt */}
            <div className="mb-3">
              <p className="font-medium text-gray-700">AI Prompt:</p>
              <p className="italic text-gray-600">{demo.prompt}</p>
            </div>

            {/* Learned Items */}
            <div>
              <p className="font-medium text-gray-700 mb-1">Learned:</p>
              <ul className="list-disc list-inside text-gray-600">
                {demo.learned.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}