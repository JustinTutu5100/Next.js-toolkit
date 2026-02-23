import PromptCard from "../components/PromptCard";

export default function PromptsPage() {
  const prompts = [
    {
      title: "Next.js Routing Basics",
      description: "Learn file-based routing and page structure using AI prompts.",
      aiPrompt: "Generate a Next.js homepage and about page using file-based routing.",
      outcome: "Functional Homepage and About page with navigation links.",
    },
    {
      title: "Layouts and Nested Pages",
      description: "Understand layouts and nested routing in Next.js.",
      aiPrompt: "Create a reusable layout component with header and footer for nested pages.",
      outcome: "Reusable layout applied to multiple pages, demonstrating nested routing.",
    },
    {
      title: "Styling with Tailwind",
      description: "Explore styling Next.js components with Tailwind CSS using prompts.",
      aiPrompt: "Style a profile card component using Tailwind utility classes.",
      outcome: "Profile card styled with responsive design, hover effects, and clean layout.",
    },
    {
      title: "Server & Client Components",
      description: "Learn the difference between Server and Client components in Next.js.",
      aiPrompt: "Create a server component and a client component and explain the difference.",
      outcome: "Working Server and Client components, showing state handling and rendering behavior.",
    },
  ];

  return (
    <div id="prompts" className="min-h-screen bg-gray-100 text-gray-900 px-6 py-16">
      <h1 className="text-4xl font-bold text-center mb-6">AI Learning Journal</h1>
      <p className="text-center text-gray-700 max-w-2xl mx-auto mb-12">
        Step-by-step AI journal. Each card shows a prompt, the AI prompt used, and the expected outcome.
      </p>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 justify-items-center">
        {prompts.map((prompt, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition w-72 flex flex-col"
          >
            {/* Prompt title & description */}
            <PromptCard title={prompt.title} description={prompt.description} />

            {/* AI Prompt */}
            <div className="mt-4 text-gray-700 text-sm">
              <p className="font-medium">AI Prompt:</p>
              <p className="italic">{prompt.aiPrompt}</p>
            </div>

            {/* Expected Outcome */}
            <div className="mt-2 text-gray-600 text-sm">
              <p className="font-medium">Expected Outcome:</p>
              <p>{prompt.outcome}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}