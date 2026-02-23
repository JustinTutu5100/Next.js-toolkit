type DemoCardProps = {
  name: string;
  role: string;
  avatarUrl: string;
  concepts?: string[];
};

export default function DemoCard({ name, role, avatarUrl, concepts = [] }: DemoCardProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition w-full flex flex-col items-center">
      <img
        src={avatarUrl}
        alt={name}
        className="w-24 h-24 rounded-full mb-4 object-cover"
      />
      <h2 className="text-xl font-semibold mb-1">{name}</h2>
      <p className="text-gray-500 mb-3">{role}</p>

      {/* Concept badges */}
      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {concepts.map((concept, idx) => (
          <span
            key={idx}
            className="text-xs font-semibold px-2 py-1 rounded-full bg-indigo-100 text-indigo-700"
          >
            {concept}
          </span>
        ))}
      </div>
    </div>
  );
}