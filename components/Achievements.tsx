export default function Achievements() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold mb-10">
        Achievements
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="border border-gray-700 rounded-xl p-6">
          <h3 className="text-xl font-semibold">
            SSLC
          </h3>
          <p>99%</p>
        </div>

        <div className="border border-gray-700 rounded-xl p-6">
          <h3 className="text-xl font-semibold">
            PUC
          </h3>
          <p>94%</p>
        </div>

        <div className="border border-gray-700 rounded-xl p-6">
          <h3 className="text-xl font-semibold">
            India Tech Summit Innovate 2026
          </h3>
          <p>Successfully Completed Round 2</p>
        </div>

        <div className="border border-gray-700 rounded-xl p-6">
          <h3 className="text-xl font-semibold">
            Hackathons & Innovation
          </h3>
          <p>Active Participant in National-Level Events</p>
        </div>
      </div>
    </section>
  );
}