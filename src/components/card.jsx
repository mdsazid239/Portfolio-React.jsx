const projects = [
  {
    title: "Portfolio Website",
    description: "Responsive React + Tailwind CSS portfolio site with smooth animations.",
    link: "#"
  },
  {
    title: "E-commerce App",
    description: "React + Redux + Tailwind e-commerce project with cart functionality.",
    link: "#"
  },
  {
    title: "Admin Dashboard",
    description: "Professional admin dashboard UI with charts and clean design.",
    link: "#"
  }
];

export default function Card() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">My Projects</h2>
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {projects.map((proj, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition transform hover:-translate-y-2">
            <h3 className="text-2xl font-semibold mb-3 text-gray-800">{proj.title}</h3>
            <p className="text-gray-600 mb-4">{proj.description}</p>
            <a href={proj.link} className="text-blue-600 font-semibold hover:underline">
              View Project
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}