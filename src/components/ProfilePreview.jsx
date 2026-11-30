import { motion } from "framer-motion";
import {
  UserRound,
  BriefcaseBusiness,
  Code2,
  FolderKanban,
  GraduationCap,
  Award,
  Trophy,
  MapPin,
  Mail,
  Globe,
  ExternalLink,
  Calendar,
} from "lucide-react";

const Section = ({ icon: Icon, title, children }) => (
  <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
    <div className="mb-5 flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
        <Icon size={19} />
      </div>
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
    </div>

    {children}
  </section>
);

const SkillGroup = ({ title, skills }) => {
  if (!skills?.length) return null;

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-gray-500">{title}</p>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={`${skill}-${index}`}
            className="rounded-lg border border-violet-100 bg-violet-50 px-3 py-1.5 text-sm text-violet-700"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

const formatDate = (date) => {
  if (!date) return "";

  const value = String(date).trim();

  if (/^\d{4}-\d{2}$/.test(value)) {
    const [year, month] = value.split("-");

    return new Date(Number(year), Number(month) - 1).toLocaleDateString(
      "en-US",
      {
        month: "short",
        year: "numeric",
      }
    );
  }

  if (/^\d{4}$/.test(value)) {
    return value;
  }

  const parsedDate = new Date(value);

  if (Number.isNaN(parsedDate.getTime())) {
    return value;
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
};

const getDuration = (startDate, endDate, currentlyWorking) => {
  const start = formatDate(startDate);
  const end = currentlyWorking ? "Present" : formatDate(endDate);

  if (!start && !end) return "";

  return `${start || "Unknown"} - ${end || "Unknown"}`;
};

const getInitials = (name) => {
  if (!name) return "AI";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
};

const ProfilePreview = ({ data }) => {
  const profile = data?.profile || {};
  const skills = data?.skills || {};
  const experience = data?.experience || [];
  const projects = data?.projects || [];
  const education = data?.education || [];
  const certifications = data?.certifications || [];
  const achievements = data?.achievements || [];

  const hasSkills = Object.values(skills).some(
    (value) => Array.isArray(value) && value.length > 0
  );

  const socialLinks = profile.socialLinks || [];

  const allSectionsEmpty =
    !profile.name &&
    !profile.headline &&
    !profile.summary &&
    !hasSkills &&
    experience.length === 0 &&
    projects.length === 0 &&
    education.length === 0 &&
    certifications.length === 0 &&
    achievements.length === 0;

  if (allSectionsEmpty) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-500">
          <UserRound size={25} />
        </div>

        <h2 className="mt-4 text-lg font-semibold text-gray-900">
          No profile information found
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          We couldn't find any structured information in this profile.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Profile header */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm"
      >
        <div className="h-32 bg-gradient-to-r from-[#241746] via-violet-700 to-indigo-600 sm:h-40" />

        <div className="px-5 pb-6 sm:px-7">
          <div className="-mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border-4 border-white bg-gradient-to-br from-violet-100 to-indigo-100 text-2xl font-bold text-violet-700 shadow-sm sm:h-28 sm:w-28">
              {getInitials(profile.name)}
            </div>

            <div className="min-w-0 flex-1 pb-1">
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                {profile.name || "Your Name"}
              </h1>

              {profile.headline && (
                <p className="mt-1 text-sm leading-6 text-gray-600 sm:text-base">
                  {profile.headline}
                </p>
              )}
            </div>
          </div>

          {/* Contact details */}
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-500">
            {profile.location && (
              <span className="flex items-center gap-2">
                <MapPin size={15} />
                {profile.location}
              </span>
            )}

            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 transition hover:text-violet-600"
              >
                <Mail size={15} />
                {profile.email}
              </a>
            )}

            {profile.website && (
              <a
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition hover:text-violet-600"
              >
                <Globe size={15} />
                Website
                <ExternalLink size={12} />
              </a>
            )}
          </div>

          {socialLinks.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {socialLinks.map((link, index) => (
                <a
                  key={`${link.platform}-${index}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:border-violet-300 hover:text-violet-700"
                >
                  {link.platform}
                  <ExternalLink size={12} />
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.section>

      {/* Professional summary */}
      {profile.summary && (
        <Section icon={UserRound} title="About">
          <p className="whitespace-pre-line text-sm leading-7 text-gray-600">
            {profile.summary}
          </p>
        </Section>
      )}

      {/* Skills */}
      {hasSkills && (
        <Section icon={Code2} title="Skills">
          <div className="space-y-5">
            <SkillGroup
              title="Programming Languages"
              skills={skills.programmingLanguages}
            />
            <SkillGroup title="Frameworks" skills={skills.frameworks} />
            <SkillGroup title="Libraries" skills={skills.libraries} />
            <SkillGroup title="Backend" skills={skills.backend} />
            <SkillGroup title="Frontend" skills={skills.frontend} />
            <SkillGroup title="Databases" skills={skills.databases} />
            <SkillGroup title="Tools" skills={skills.tools} />
            <SkillGroup title="Other Skills" skills={skills.other} />
          </div>
        </Section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <Section icon={BriefcaseBusiness} title="Experience">
          <div className="space-y-6">
            {experience.map((item, index) => (
              <div
                key={`${item.company}-${index}`}
                className="relative border-l-2 border-violet-100 pl-5"
              >
                <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-violet-500 bg-white" />

                <h3 className="font-semibold text-gray-900">
                  {item.role || item.title || "Position"}
                </h3>

                <p className="mt-1 text-sm font-medium text-violet-600">
                  {item.company || "Company"}
                </p>

                {(item.location || item.employmentType) && (
                  <p className="mt-1 text-xs text-gray-500">
                    {[item.location, item.employmentType]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}

                {(item.startDate || item.endDate || item.currentlyWorking) && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-400">
                    <Calendar size={13} />
                    {getDuration(
                      item.startDate,
                      item.endDate,
                      item.currentlyWorking
                    )}
                  </p>
                )}

                {item.description && (
                  <p className="mt-3 whitespace-pre-line text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>
                )}

                {item.achievements?.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {item.achievements.map((achievement, achievementIndex) => (
                      <li
                        key={achievementIndex}
                        className="flex gap-2 text-sm leading-6 text-gray-600"
                      >
                        <span className="mt-0.5 text-violet-500">✦</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                )}

                {item.technologies?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.technologies.map((technology, technologyIndex) => (
                      <span
                        key={technologyIndex}
                        className="rounded-md bg-gray-100 px-2.5 py-1 text-xs text-gray-600"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <Section icon={FolderKanban} title="Projects">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((project, index) => (
              <div
                key={`${project.name}-${index}`}
                className="rounded-2xl border border-gray-100 bg-gray-50 p-4 transition hover:border-violet-200 hover:bg-violet-50/30"
              >
                <h3 className="font-semibold text-gray-900">
                  {project.name || "Untitled Project"}
                </h3>

                {project.description && (
                  <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-600">
                    {project.description}
                  </p>
                )}

                {project.highlights?.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {project.highlights.map((highlight, highlightIndex) => (
                      <li
                        key={highlightIndex}
                        className="flex gap-2 text-xs leading-5 text-gray-600"
                      >
                        <span className="text-violet-500">✦</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}

                {project.technologies?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((technology, techIndex) => (
                      <span
                        key={techIndex}
                        className="rounded-md bg-violet-100 px-2 py-1 text-xs text-violet-700"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                )}

                {(project.liveUrl || project.sourceUrl) && (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-600 hover:text-violet-800"
                      >
                        Live Demo <ExternalLink size={13} />
                      </a>
                    )}

                      {project.sourceUrl && (
                        <a
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-gray-900"
                        >
                          Source Code <Code2 size={13} />
                        </a>
                      )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <Section icon={GraduationCap} title="Education">
          <div className="space-y-5">
            {education.map((item, index) => (
              <div
                key={`${item.institution}-${index}`}
                className="rounded-xl border border-gray-100 bg-gray-50 p-4"
              >
                <h3 className="font-semibold text-gray-900">
                  {item.institution || "Institution"}
                </h3>

                {(item.degree || item.fieldOfStudy) && (
                  <p className="mt-1 text-sm text-gray-600">
                    {[item.degree, item.fieldOfStudy]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}

                {(item.startDate || item.endDate) && (
                  <p className="mt-2 text-xs text-gray-400">
                    {[formatDate(item.startDate), formatDate(item.endDate)]
                      .filter(Boolean)
                      .join(" - ")}
                  </p>
                )}

                {item.grade && (
                  <p className="mt-2 text-sm font-medium text-violet-600">
                    Grade: {item.grade}
                  </p>
                )}

                {item.description && (
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <Section icon={Award} title="Certifications">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {certifications.map((certification, index) => (
              <div
                key={`${certification.name}-${index}`}
                className="rounded-xl border border-gray-100 bg-gray-50 p-4"
              >
                <h3 className="text-sm font-semibold text-gray-900">
                  {certification.name || "Certification"}
                </h3>

                {certification.issuer && (
                  <p className="mt-1 text-sm text-gray-500">
                    {certification.issuer}
                  </p>
                )}

                {certification.issueDate && (
                  <p className="mt-2 text-xs text-gray-400">
                    {formatDate(certification.issueDate)}
                  </p>
                )}

                {certification.credentialUrl && (
                  <a
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-violet-600 hover:text-violet-800"
                  >
                    View Credential <ExternalLink size={12} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <Section icon={Trophy} title="Achievements">
          <div className="space-y-3">
            {achievements.map((achievement, index) => (
              <div
                key={`${achievement.title}-${index}`}
                className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/50 p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                  <Trophy size={17} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-900">
                    {achievement.title || "Achievement"}
                  </h3>

                  {achievement.description && (
                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      {achievement.description}
                    </p>
                  )}

                  {achievement.date && (
                    <p className="mt-2 text-xs text-gray-400">
                      {formatDate(achievement.date)}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
};

export default ProfilePreview;