import Achievements from "../components/Achievements";
import Certificates from "../components/Certificates";
import Projects from "../components/Projects";
import About from "../components/About";
import Navbar from "../components/Navbar";
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
  <Navbar />
  <About />
  <Projects />
  <Certificates />
  <Achievements />
      <section className="flex flex-col items-center justify-center min-h-screen text-center px-6">
        <h1 className="text-5xl font-bold mb-4">
          Nithin B
        </h1>

        <h2 className="text-2xl mb-4">
          Computer Science & Engineering Student
        </h2>

        <p className="max-w-2xl text-gray-300">
          Passionate about Artificial Intelligence, Web Development,
          Software Development, and building technology solutions
          for real-world problems.
        </p>

        <div className="flex gap-4 mt-8">
          <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold">
            View Projects
          </button>

          <a
  href="/resume/Nithin_B_Resume.pdf"
  target="_blank"
  className="border border-white px-6 py-3 rounded-lg"
>
  Download Resume
</a>
        </div>
      </section>
    </main>
  );
}