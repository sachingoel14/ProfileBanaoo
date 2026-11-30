
import React from "react";

export default function DeveloperTemplate({ profile }) {
  const personal = profile?.profile || {};
  const skills = profile?.skills || {};
  const experience = profile?.experience || [];
  const projects = profile?.projects || [];
  const education = profile?.education || [];
  const socialLinks = personal?.socialLinks || {};

  const name = personal.name || "Developer";
  const headline = personal.headline || "Software Developer";
  const summary =
    personal.summary || "Welcome to my developer portfolio.";
  const email = personal.email || "";
  const location = personal.location || "";

  const github =
    socialLinks.github ||
    socialLinks.githubUrl ||
    personal.github ||
    personal.githubUrl ||
    "";

  const linkedin =
    socialLinks.linkedin ||
    socialLinks.linkedinUrl ||
    personal.linkedin ||
    personal.linkedinUrl ||
    "";

  const website =
    personal.website ||
    socialLinks.website ||
    socialLinks.portfolio ||
    "";

  const skillGroups = Object.entries(skills).filter(
    ([, values]) =>
      Array.isArray(values) && values.length > 0
  );

  const formatSkillTitle = (title) =>
    title
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase());

  const getProjectLink = (project) =>
    project.liveUrl ||
    project.demoUrl ||
    project.url ||
    project.website ||
    "";

  const getProjectGithub = (project) =>
    project.githubUrl ||
    project.github ||
    project.sourceCode ||
    "";

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a
            href="#home"
            className="text-xl font-bold tracking-tight"
          >
            {name}
            <span className="text-emerald-400">.</span>
          </a>

          <div className="hidden gap-8 text-sm text-gray-400 md:flex">
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>
            <a href="#experience" className="transition hover:text-white">
              Experience
            </a>
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </div>

          {email && (
            <a
              href={`mailto:${email}`}
              className="rounded-lg border border-white/15 px-4 py-2 text-sm transition hover:border-emerald-400 hover:text-emerald-400"
            >
              Let's Talk ↗
            </a>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="relative overflow-hidden px-6 py-28 md:py-36"
      >
        <div className="absolute left-1/2 top-20 -z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-5xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-sm text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Available for opportunities
          </div>

          <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Hi, I'm{" "}
            <span className="text-emerald-400">{name}</span>
          </h1>

          <h2 className="mt-6 text-2xl font-medium text-gray-300 md:text-4xl">
            {headline}
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">
            {summary}
          </p>

          {location && (
            <p className="mt-4 text-sm text-gray-500">
              📍 {location}
            </p>
          )}

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-xl bg-emerald-400 px-6 py-3 font-semibold text-black transition hover:bg-emerald-300"
            >
              Explore Projects ↗
            </a>

            {email && (
              <a
                href={`mailto:${email}`}
                className="rounded-xl border border-white/15 px-6 py-3 font-semibold transition hover:border-emerald-400 hover:text-emerald-400"
              >
                Contact Me
              </a>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-6 text-sm text-gray-400">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-emerald-400"
              >
                GitHub ↗
              </a>
            )}

            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-emerald-400"
              >
                LinkedIn ↗
              </a>
            )}

            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-emerald-400"
              >
                Website ↗
              </a>
            )}
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="border-t border-white/5 px-6 py-24"
      >
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
            About Me
          </p>

          <h2 className="mb-8 text-3xl font-bold md:text-5xl">
            Turning ideas into
            <span className="text-gray-500"> reality.</span>
          </h2>

          <p className="max-w-3xl whitespace-pre-line text-lg leading-8 text-gray-400">
            {summary}
          </p>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="border-t border-white/5 bg-[#0e0e0e] px-6 py-24"
      >
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
            Tech Stack
          </p>

          <h2 className="mb-12 text-3xl font-bold md:text-5xl">
            Technologies I work with
          </h2>

          {skillGroups.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2">
              {skillGroups.map(([category, values]) => (
                <div
                  key={category}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
                >
                  <h3 className="mb-5 text-lg font-semibold text-white">
                    {formatSkillTitle(category)}
                  </h3>

                  <div className="flex flex-wrap gap-3">
                    {values.map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300 transition hover:border-emerald-400/40 hover:text-emerald-400"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">Skills information is not available.</p>
          )}
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        className="border-t border-white/5 px-6 py-24"
      >
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
            Career
          </p>

          <h2 className="mb-12 text-3xl font-bold md:text-5xl">
            Experience
          </h2>

          {experience.length > 0 ? (
            <div className="space-y-8">
              {experience.map((job, index) => (
                <div
                  key={index}
                  className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8"
                >
                  <div className="flex flex-col justify-between gap-3 md:flex-row">
                    <div>
                      <h3 className="text-xl font-bold">
                        {job.title || job.position || "Role"}
                      </h3>

                      <p className="mt-2 text-emerald-400">
                        {job.company || ""}
                      </p>
                    </div>

                    <p className="text-sm text-gray-500">
                      {job.startDate || job.duration || ""}
                      {job.endDate
                        ? ` — ${job.currentlyWorking ? "Present" : job.endDate}`
                        : ""}
                    </p>
                  </div>

                  {job.location && (
                    <p className="mt-2 text-sm text-gray-500">
                      {job.location}
                    </p>
                  )}

                  {job.description && (
                    <p className="mt-5 whitespace-pre-line leading-7 text-gray-400">
                      {job.description}
                    </p>
                  )}

                  {Array.isArray(job.achievements) &&
                    job.achievements.length > 0 && (
                      <ul className="mt-5 space-y-2">
                        {job.achievements.map((achievement, i) => (
                          <li
                            key={i}
                            className="flex gap-3 text-sm leading-6 text-gray-400"
                          >
                            <span className="text-emerald-400">↗</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">
              Experience details are not available.
            </p>
          )}
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="border-t border-white/5 bg-[#0e0e0e] px-6 py-24"
      >
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
            Portfolio
          </p>

          <h2 className="mb-12 text-3xl font-bold md:text-5xl">
            Featured Projects
          </h2>

          {projects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project, index) => {
                const liveLink = getProjectLink(project);
                const githubLink = getProjectGithub(project);

                return (
                  <div
                    key={index}
                    className="group rounded-2xl border border-white/10 bg-[#111111] p-7 transition hover:border-emerald-400/30"
                  >
                    <div className="mb-6 flex items-start justify-between">
                      <span className="text-3xl text-emerald-400">
                        0{index + 1}
                      </span>

                      <span className="text-gray-500 transition group-hover:text-emerald-400">
                        ↗
                      </span>
                    </div>

                    <h3 className="text-xl font-bold transition group-hover:text-emerald-400">
                      {project.name || project.title || "Untitled Project"}
                    </h3>

                    <p className="mt-4 whitespace-pre-line leading-7 text-gray-400">
                      {project.description || "No description available."}
                    </p>

                    {Array.isArray(project.technologies) &&
                      project.technologies.length > 0 && (
                        <div className="mt-6 flex flex-wrap gap-2">
                          {project.technologies.map((tech, i) => (
                            <span
                              key={i}
                              className="rounded-md bg-white/5 px-3 py-1 text-xs text-gray-400"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                    <div className="mt-7 flex flex-wrap gap-5">
                      {githubLink && (
                        <a
                          href={githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-gray-300 transition hover:text-emerald-400"
                        >
                          Source Code ↗
                        </a>
                      )}

                      {liveLink && (
                        <a
                          href={liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-gray-300 transition hover:text-emerald-400"
                        >
                          Live Demo ↗
                        </a>
                        )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-500">
              Projects will appear here when available.
            </p>
          )}
        </div>
      </section>

      {/* Education */}
      {education.length > 0 && (
        <section className="border-t border-white/5 px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
              Education
            </p>

            <h2 className="mb-12 text-3xl font-bold md:text-5xl">
              Academic Background
            </h2>

            <div className="space-y-5">
              {education.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 p-6"
                >
                  <h3 className="text-lg font-bold">
                    {item.degree || item.title || item.course || "Education"}
                  </h3>

                  <p className="mt-2 text-emerald-400">
                    {item.institution || item.school || item.university || ""}
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    {item.startDate || item.year || ""}
                    {item.endDate ? ` — ${item.endDate}` : ""}
                  </p>

                  {item.description && (
                    <p className="mt-4 text-gray-400">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section
        id="contact"
        className="border-t border-white/5 bg-[#0e0e0e] px-6 py-24"
      >
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold md:text-6xl">
            Let's build something
            <span className="text-emerald-400"> great.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-400">
            Interested in collaborating, discussing an opportunity, or just talking
            about technology? Feel free to reach out.
          </p>

          {email && (
            <a
              href={`mailto:${email}`}
              className="mt-10 inline-flex items-center gap-3 rounded-xl bg-emerald-400 px-7 py-4 font-semibold text-black transition hover:bg-emerald-300"
            >
              <span>Send me an email</span>
              <span>↗</span>
            </a>
          )}

          <div className="mt-10 flex justify-center gap-8 text-sm text-gray-400">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-emerald-400"
              >
                GitHub ↗
              </a>
            )}

            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-emerald-400"
              >
                LinkedIn ↗
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} {name}. All rights reserved.
          </p>

          <a
            href="#home"
            className="transition hover:text-emerald-400"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
