import TechBadge from "../components/TechBadge";
import Link from "next/link";

export default function ToolkitPage() {
  const steps = [
    {
      title: "Next.js Basics",
      description: "Learn what Next.js is and why it's useful.",
      link: "/prompts#nextjs-basics",
    },
    {
      title: "Routing & Pages",
      description: "Understand file-based routing and creating pages.",
      link: "/prompts#routing",
    },
    {
      title: "Layouts & Components",
      description: "Build reusable components and layouts in Next.js.",
      link: "/prompts#layouts",
    },
    {
      title: "Styling with Tailwind",
      description: "Learn to style your components easily with Tailwind CSS.",
      link: "/prompts#tailwind",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 px-6 py-16">
      <h1 className="text-4xl font-bold mb-6 text-center">Beginner-Friendly Next.js Toolkit</h1>
      <p className="text-gray-700 max-w-2xl mx-auto text-center mb-10">
        Follow this roadmap to learn Next.js step by step using AI prompts and working demos.
      </p>

      <div className="flex flex-wrap gap-4 justify-center mb-12">
        <TechBadge name="Next.js" color="bg-black text-white" />
        <TechBadge name="TypeScript" color="bg-blue-700 text-white" />
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        {steps.map((step, idx) => (
          <Link
            key={idx}
            href={step.link}
            className="block bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-2">{step.title}</h2>
            <p className="text-gray-600">{step.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}