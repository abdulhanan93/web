// src/app/courses/page.tsx
export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <h1 className="text-3xl font-bold text-center mb-8">Online Courses</h1>
      
      {/* Top Doodle Image */}
      <div className="mb-10">
        <img src="/images/doodle.jpg" alt="Doodle" className="w-full max-h-64 object-contain mx-auto" />
      </div>

      {/* Course Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white shadow-md p-4 rounded">
          <img src="/images/course1.jpg" alt="Course 1" className="w-full h-48 object-cover rounded" />
          <h2 className="text-xl font-semibold mt-4">Frontend Development</h2>
          <p className="text-sm text-gray-600 mt-2">
            Learn HTML, CSS, JavaScript, React and build responsive websites.
          </p>
        </div>

        <div className="bg-white shadow-md p-4 rounded">
          <img src="/images/course2.jpg" alt="Course 2" className="w-full h-48 object-cover rounded" />
          <h2 className="text-xl font-semibold mt-4">Backend with Node.js</h2>
          <p className="text-sm text-gray-600 mt-2">
            Learn backend development using Node.js, Express and databases.
          </p>
        </div>

        <div className="bg-white shadow-md p-4 rounded">
          <img src="/images/course3.jpg" alt="Course 3" className="w-full h-48 object-cover rounded" />
          <h2 className="text-xl font-semibold mt-4">Full Stack Projects</h2>
          <p className="text-sm text-gray-600 mt-2">
            Build real-world full stack apps using Next.js, APIs and MongoDB.
          </p>
        </div>
      </div>
    </div>
  );
}
