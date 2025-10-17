// src/app/page.tsx
export default function HomePage() {
  return (
    <div className="h-screen bg-[url('/images/home-bg.jpg')] bg-cover bg-center flex items-center justify-center text-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Learn Web Development</h1>
        <p className="mt-4 text-lg">Master modern web development with Next.js, Tailwind & TypeScript.</p>
      </div>
    </div>
  );
}
