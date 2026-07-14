export default function Certificates() {
  const certificates = [
    "Design Thinking",
    "Interpersonal Skills",
    "Active Listening Skills for Students",
    "Basics of Python",
    "Generative AI for All",
    "Presentation Skills",
    "Python Essentials 1",
    "Python Essentials 2",
    "Bridging the Gap Towards Self-Assurance",
    "Karnataka State Energy Quiz 2026",
  ];

  return (
    <section
      id="certificates"
      className="max-w-6xl mx-auto px-6 py-20"
    >
      <h2 className="text-4xl font-bold mb-10">
        Certifications
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        {certificates.map((certificate) => (
          <div
            key={certificate}
            className="border border-gray-700 rounded-xl p-4"
          >
            <h3 className="text-lg font-semibold">
              {certificate}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}