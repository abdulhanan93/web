// src/app/layout.tsx
import Navbar from '@/components/navbar'



export const metadata = {
  title: 'Learn Web Development',
  description: 'Next.js 15 site with Tailwind and TypeScript',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans bg-white text-gray-900">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  )
}
