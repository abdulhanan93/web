// src/app/developer/page.tsx
export default function DeveloperPage() {
  return (
    <div className="min-h-screen p-10 bg-white">
      <h1 className="text-3xl font-bold text-center mb-8">Our Developers</h1>

      {/* Two Developer Photos Side-by-side */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-10">
        <img src="/images/dev1.jpg" alt="Developer 1" className="w-72 h-72 object-cover rounded-lg" />
        <img src="/images/dev2.jpg" alt="Developer 2" className="w-72 h-72 object-cover rounded-lg" />
      </div>

      {/* Big Group Image */}
      <div className="text-center">
        <img src="/images/team.jpg" alt="Team" className="max-w-4xl mx-auto rounded-lg shadow-md" />
      </div>
    </div>
  );
}
