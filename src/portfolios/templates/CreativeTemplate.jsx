import { ArrowUpRight } from "lucide-react";

export default function CreativeTemplate({ profile }) {
  const personal = profile?.profile || {};
  const projects = profile?.projects || [];
  const experience = profile?.experience || [];
  const skills = profile?.skills || {};

  const allSkills = Object.values(skills).flat().filter(Boolean);

  return (
    <div className="min-h-screen bg-[#fff8ec] text-[#24142e]">
      {/* Navbar */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <span className="font-black text-xl tracking-tight">
          {personal.name || "Creative Portfolio"}
          <span className="text-fuchsia-600">✳</span>
        </span>

        <a
          href="#contact"
          className="px-5 py-2.5 rounded-full bg-[#24142e] text-white text-sm hover:bg-fuchsia-700 transition"
        >
          Let's Connect ↗
        </a>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="inline-block bg-[#ffdb65] px-4 py-2 rounded-full text-sm font-semibold rotate-[-2deg] mb-8">
          ✦ Available for opportunities
        </div>

        <h1 className="text-5xl md:text-8xl font-black tracking-tight leading-[1.05]">
          {personal.headline || `Hey, I'm ${personal.name || "you"}!`}
        </h1>

        <p className="mt-8 max-w-2xl text-lg md:text-xl leading-8 text-[#6b5875]">
          {personal.summary}
        </p>

        {personal.email && (
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 mt-8 px-6 py-4 bg-fuchsia-600 text-white rounded-2xl font-semibold hover:bg-fuchsia-700 transition"
          >
            Get in touch
            <ArrowUpRight size={18} />
          </a>
        )}
      </section>

      {/* Skills */}
      {allSkills.length > 0 && (
        <section className="bg-[#24142e] text-white py-16">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-black mb-8">My creative toolkit ✦</h2>

            <div className="flex flex-wrap gap-3">
              {allSkills.map((skill, i) => (
                <span
                  key={`${skill}-${i}`}
                  className="px-4 py-2 rounded-full border border-white/20 bg-white/5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl md:text-6xl font-black mb-12">
          Things I've built<span className="text-fuchsia-600">.</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <article
              key={i}
              className={`rounded-[2rem] p-8 md:p-10 ${
                i % 2 === 0
                  ? "bg-[#ffd86a]"
                  : "bg-[#d8c5ff]"
              }`}
            >
              <span className="text-sm font-bold opacity-60">
                PROJECT 0{i + 1}
              </span>

              <h3 className="text-3xl font-black mt-5">
                {project.name || project.title}
              </h3>

              <p className="leading-7 mt-4 opacity-75">{project.description}</p>

              <div className="flex flex-wrap gap-2 mt-6">
                {(project.technologies || []).map((tech, j) => (
                  <span
                    key={j}
                    className="text-xs font-semibold px-3 py-1.5 bg-black/5 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 mt-8 font-bold"
                >
                  Explore project <ArrowUpRight size={17} />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="bg-[#e8dfff] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-black mb-12">My journey ✦</h2>

          <div className="space-y-8">
            {experience.map((job, i) => (
              <article
                key={i}
                className="border-b border-[#24142e]/15 pb-8 grid md:grid-cols-[220px_1fr] gap-4"
              >
                <p className="text-sm opacity-60">
                  {[job.startDate, job.endDate].filter(Boolean).join(" — ")}
                </p>

                <div>
                  <h3 className="text-2xl font-bold">
                    {job.title || job.role}
                  </h3>
                  <p className="font-medium mt-1">{job.company}</p>
                  <p className="leading-7 opacity-70 mt-4">{job.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <footer id="contact" className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-5xl md:text-7xl font-black tracking-tight">
          Let's make something
          <span className="block text-fuchsia-600">awesome together.</span>
        </h2>

        {personal.email && (
          <a
            href={`mailto:${personal.email}`}
            className="inline-block mt-8 text-xl font-bold border-b-2 border-fuchsia-600 pb-2"
          >
            {personal.email} ↗
          </a>
        )}

        <div className="mt-20 flex justify-between text-sm text-[#6b5875]">
          <span>{personal.name || "Portfolio"}</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}