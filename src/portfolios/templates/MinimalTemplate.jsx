export default function MinimalTemplate({ profile }) {
  const personal = profile?.profile || {};
  const projects = profile?.projects || [];
  const experience = profile?.experience || [];
  const skills = profile?.skills || {};

  const allSkills = Object.values(skills).flat().filter(Boolean);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#222]">
      <header className="max-w-5xl mx-auto px-6 py-8 flex justify-between items-center">
        <h1 className="font-bold tracking-tight text-lg">
          {personal.name || "Portfolio"}
        </h1>

        <nav className="flex gap-5 text-sm text-gray-500">
          <a href="#projects" className="hover:text-black">Projects</a>
          <a href="#experience" className="hover:text-black">Experience</a>
          <a href="#contact" className="hover:text-black">Contact</a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-6">
        <section className="py-24 md:py-36">
          <p className="text-sm text-gray-500 mb-6">
            Portfolio / {personal.location || "Professional"}
          </p>

          <h2 className="text-4xl md:text-7xl font-semibold tracking-tight leading-tight max-w-4xl">
            {personal.headline || `Hello, I'm ${personal.name || "a professional"}.`}
          </h2>

          <p className="max-w-2xl mt-8 text-lg leading-8 text-gray-600">
            {personal.summary}
          </p>

          {personal.email && (
            <a
              href={`mailto:${personal.email}`}
              className="inline-block mt-8 pb-1 border-b border-black text-sm font-medium"
            >
              Get in touch ↗
            </a>
          )}
        </section>

        {allSkills.length > 0 && (
          <section className="py-16 border-t border-gray-200">
            <h2 className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-8">
              Expertise
            </h2>

            <div className="flex flex-wrap gap-3">
              {allSkills.map((skill, i) => (
                <span
                  key={`${skill}-${i}`}
                  className="px-4 py-2 border border-gray-200 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        <section id="experience" className="py-16 border-t border-gray-200">
          <h2 className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-10">
            Experience
          </h2>

          <div className="space-y-10">
            {experience.map((job, i) => (
              <article key={i} className="grid md:grid-cols-[200px_1fr] gap-4">
                <p className="text-sm text-gray-500">
                  {[job.startDate, job.endDate].filter(Boolean).join(" — ")}
                </p>

                <div>
                  <h3 className="text-xl font-semibold">
                    {job.title || job.role}
                  </h3>
                  <p className="text-gray-500 mt-1">{job.company}</p>
                  <p className="text-gray-600 leading-7 mt-4">{job.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="py-16 border-t border-gray-200">
          <h2 className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-10">
            Selected Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            {projects.map((project, i) => (
              <article key={i} className="group">
                <div className="aspect-[16/10] bg-gray-200 rounded-2xl flex items-center justify-center text-gray-400 text-4xl">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <h3 className="text-xl font-semibold mt-5">
                  {project.name || project.title}
                </h3>

                <p className="text-gray-600 leading-7 mt-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {(project.technologies || []).map((tech, j) => (
                    <span key={j} className="text-xs text-gray-500">
                      {tech}
                    </span>
                  ))}
                </div>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-4 text-sm border-b border-gray-400 pb-1"
                  >
                    View project ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="py-20 border-t border-gray-200">
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Have something in mind?
          </h2>

          <p className="text-gray-500 mt-5">
            I'm always open to interesting opportunities.
          </p>

          {personal.email && (
            <a
              href={`mailto:${personal.email}`}
              className="inline-block mt-8 text-lg border-b border-black pb-1"
            >
              {personal.email} ↗
            </a>
          )}
        </section>
      </main>

      <footer className="max-w-5xl mx-auto px-6 py-8 border-t border-gray-200 text-sm text-gray-400">
        © {new Date().getFullYear()} {personal.name || "Portfolio"}
      </footer>
    </div>
  );
}