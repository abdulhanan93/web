// src/components/Navbar.tsx
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-black-1000 text-white p-40 flex -rowjustify-center gap-1100">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
      <Link href="/courses">OnlineCourses</Link>
      <Link href="/developer">Developer</Link>
    </nav>
  );
}
