// src/app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-6">About Us</h1>
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-10">
        <img src="/images/about1.jpg" alt="About 1" className="w-[350px] h-[350px] object-cover" />
        <img src="/images/about2.jpg" alt="About 2" className="w-[350px] h-[350px] object-cover" />
      </div>
      <div className="text-sm text-gray-600 max-w-2xl mx-auto">
        <h2 className="text-lg font-semibold mb-2">Terms and Policies</h2>
        <p>
          Hum apne users ki privacy ka khayal rakhte hain. Website ka use karke aap hamare terms ko accept karte hain.
        </p>
      </div>
    </div>
  );
}
