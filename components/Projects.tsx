export default function Projects() {
  const projects = [
    {
      name: "AgroVision AI",
      description:
        "AI-powered agricultural solution focused on improving decision-making and productivity.",
    },
    {
      name: "ChemVision AI",
      description:
        "Multi-agent AI research platform designed for chemistry research and analysis.",
    },
    {
      name: "AstroLink AI",
      description:
        "AI-based project focused on intelligent automation, communication, and decision support.",
    },
    {
      name: "AI Resume Matcher",
      description:
        "AI-powered application for matching resumes with suitable job opportunities.",
    },
    {
      name: "Medicare Pro",
      description:
        "Modern hospital website with appointment booking and healthcare information.",
    },
    {
      name: "Portfolio Website",
      description:
        "Personal portfolio showcasing projects, certifications, and achievements.",
    },
  ];

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-6 py-20"
    >
      <h2 className="text-4xl font-bold mb-10">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div
            key={project.name}
            className="border border-gray-700 rounded-xl p-6"
          >
            <h3 className="text-2xl font-semibold mb-3">
              {project.name}
            </h3>

            <p className="text-gray-300 mb-4">
              {project.description}
            </p>

            <div className="flex gap-3">
              <button className="bg-white text-black px-4 py-2 rounded">
                Demo
              </button>

              <button className="border border-white px-4 py-2 rounded">
                GitHub
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}