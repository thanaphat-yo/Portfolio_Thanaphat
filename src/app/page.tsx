import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { client } from "@/sanity/lib/client";
import { projectsQuery, experienceQuery, skillsQuery, certificationsQuery } from "@/sanity/lib/queries";

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE COMPONENT
   ═══════════════════════════════════════════════════════════ */

export default function Home() {
  return (
    <>
      {/* ─── Ambient Background Blobs ─── */}
      <div className="blob w-[600px] h-[600px] bg-primary/20 -top-[100px] -left-[100px] animate-pulse-glow" />
      <div className="blob w-[500px] h-[500px] bg-secondary-container/20 bottom-[10%] -right-[50px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      <div className="blob w-[700px] h-[700px] bg-primary-fixed/10 top-[40%] left-[20%] animate-float" />

      {/* ─── Navigation ─── */}
      <Navigation />

      {/* ─── Main Content ─── */}
      <main className="max-w-[1280px] mx-auto px-6 sm:px-8 pt-32 pb-20 flex flex-col gap-24 md:gap-32 relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <TrainingSection />
      </main>

      {/* ─── Footer ─── */}
      <Footer />
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════════════════════ */

function HeroSection() {
  return (
    <section
      className="min-h-[calc(100vh-10rem)] flex flex-col justify-center items-start gap-8 relative"
      id="hero"
    >
      <div className="flex flex-col gap-5 max-w-3xl">
        <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-tight text-on-surface">
          Thanaphat Yodda |{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            Full-Stack Developer
          </span>
        </h1>
        <p className="text-lg text-on-surface-variant leading-relaxed max-w-2xl">
          Building scalable systems with C#, ASP.NET Core, and modern user
          interfaces. Architecting solutions that drive business efficiency and
          technical excellence.
        </p>
      </div>
      <div className="flex flex-wrap gap-4 mt-2">
        <Link
          href="/#projects"
          className="btn-primary px-8 py-3 rounded-full text-base font-medium flex items-center gap-2"
        >
          View Projects
          <span className="material-symbols-outlined text-[20px]">
            arrow_forward
          </span>
        </Link>
        <Link
          href="#"
          className="btn-outline px-8 py-3 rounded-full text-base font-medium flex items-center gap-2"
        >
          Download Resume
          <span className="material-symbols-outlined text-[20px]">
            download
          </span>
        </Link>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   ABOUT SECTION
   ═══════════════════════════════════════════════════════════ */

function AboutSection() {
  return (
    <section
      className="flex flex-col md:flex-row gap-12 lg:gap-16 items-center"
      id="about"
    >
      {/* Avatar / Decorative */}
      <div className="w-full md:w-1/2 relative">
        <div className="w-full aspect-square rounded-2xl glass-card overflow-hidden relative flex items-center justify-center border-primary/30">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
          <span className="material-symbols-outlined text-[120px] text-primary/50 animate-float">
            code_blocks
          </span>
        </div>
      </div>

      {/* About Text */}
      <div className="w-full md:w-1/2 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="section-heading text-3xl lg:text-4xl text-on-surface flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-[32px]">
              person
            </span>
            About Me
          </h2>
          <Link href="/about" className="btn-outline px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
            See more
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
        </div>
        <div className="text-base text-on-surface-variant space-y-4 leading-relaxed">
          <p>
            I am a versatile Full-Stack Developer with a strong foundation in
            backend architecture and modern frontend experiences. My expertise
            lies in designing and implementing scalable internal business
            applications that streamline complex workflows.
          </p>
          <p>
            With a comprehensive background spanning software development,
            database administration, infrastructure, and network support, I
            approach problem-solving holistically. I don&apos;t just write code; I
            engineer resilient systems that deliver tangible business value.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   SKILLS SECTION
   ═══════════════════════════════════════════════════════════ */

async function SkillsSection() {
  const skills = await client.fetch(skillsQuery);
  
  if (!skills?.length) return null;

  return (
    <section className="flex flex-col gap-12" id="skills">
      <h2 className="section-heading text-3xl lg:text-4xl text-on-surface text-center">
        Technical Arsenal
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skills.map((skill: any) => (
          <div
            key={skill._id}
            className="glass-card p-8 rounded-2xl flex flex-col gap-6 hover:-translate-y-2 group transition-transform duration-300"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-[32px]">
                {skill.icon}
              </span>
            </div>
            <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-on-surface">
              {skill.title}
            </h3>
            <p className="text-base text-on-surface-variant flex-grow leading-relaxed">
              {skill.description}
            </p>
            {skill.tags && skill.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="skill-tag px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROJECTS SECTION
   ═══════════════════════════════════════════════════════════ */

async function ProjectsSection() {
  const projects = await client.fetch(projectsQuery);
  const featuredProjects = projects?.filter((p: any) => p.isFeatured).slice(0, 3) || [];

  if (!featuredProjects.length) return null;

  return (
    <section className="flex flex-col gap-12" id="projects">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="section-heading text-3xl lg:text-4xl text-on-surface flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-[32px]">
            folder_open
          </span>
          Featured Projects
        </h2>
        <Link href="/projects" className="btn-outline px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
          See more
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredProjects.map((project: any) => (
          <div
            key={project._id}
            className="glass-card rounded-2xl overflow-hidden flex flex-col group"
          >
            {/* Project Image */}
            <div className="h-48 relative overflow-hidden">
              {project.image && (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>

            {/* Project Content */}
            <div className="p-6 flex flex-col gap-4 flex-grow">
              {project.tags && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="project-tag px-4 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-on-surface">
                {project.title}
              </h3>
              <p className="text-base text-on-surface-variant leading-relaxed">
                {project.description}
              </p>
              <div className="flex justify-between items-center mt-auto pt-4">
                <Link href={`/projects#${project.slug}`} className="btn-primary px-6 py-2.5 rounded-xl text-sm flex items-center gap-2">
                  View Details
                  <span className="material-symbols-outlined text-[20px]">
                    arrow_forward
                  </span>
                </Link>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="text-on-surface-variant hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">code</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   EXPERIENCE SECTION
   ═══════════════════════════════════════════════════════════ */

async function ExperienceSection() {
  const experiences = await client.fetch(experienceQuery);

  if (!experiences?.length) return null;

  return (
    <section className="flex flex-col gap-12" id="experience">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="section-heading text-3xl lg:text-4xl text-on-surface flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-[32px]">
            work
          </span>
          Experience
        </h2>
        <Link href="/experience" className="btn-outline px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
          See more
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </Link>
      </div>

      {/* Timeline */}
      <div className="relative border-l border-white/10 ml-6 md:ml-12 pl-8 md:pl-12 flex flex-col gap-12 py-4">
        {experiences.map((exp: any) => {
          const isPrimary = exp.badgeVariant === "primary" || !exp.badgeVariant;
          return (
            <div key={exp._id} className="relative group">
              {/* Timeline Dot */}
              <div
                className={`absolute -left-[41px] md:-left-[57px] top-2 w-4 h-4 rounded-full transition-transform duration-300 group-hover:scale-150 ${
                  isPrimary
                    ? "bg-primary timeline-dot"
                    : "bg-secondary-container border-2 border-background"
                }`}
              />

              {/* Experience Card */}
              <div
                className={`glass-card p-6 sm:p-8 rounded-2xl transition-colors duration-300 ${
                  isPrimary
                    ? "hover:border-primary/30"
                    : "hover:border-secondary/30"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-on-surface">
                    {exp.role}
                  </h3>
                  <span
                    className={`text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full inline-block w-fit ${
                      isPrimary
                        ? "text-primary bg-primary/10"
                        : "text-secondary bg-secondary/10"
                    }`}
                  >
                    {exp.companyShort || exp.company} | {exp.status}
                  </span>
                </div>
                {exp.description && (
                  <p className="text-base text-on-surface-variant mb-4 leading-relaxed">
                    {exp.description}
                  </p>
                )}
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="text-base text-on-surface-variant list-none space-y-3">
                    {exp.achievements.map((item: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          className={`material-symbols-outlined text-[20px] mt-0.5 shrink-0 ${
                            isPrimary ? "text-primary" : "text-secondary"
                          }`}
                        >
                          check_circle
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   TRAINING / CERTIFICATIONS SECTION
   ═══════════════════════════════════════════════════════════ */

async function TrainingSection() {
  const certifications = await client.fetch(certificationsQuery);

  if (!certifications?.length) return null;

  return (
    <section className="flex flex-col gap-12" id="training">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="section-heading text-3xl lg:text-4xl text-on-surface flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-[32px]">
            school
          </span>
          Training & Certifications
        </h2>
        <Link href="/training" className="btn-outline px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
          See more
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certifications.slice(0, 3).map((cert: any) => (
          <div
            key={cert._id}
            className="glass-card training-card rounded-xl p-6 flex flex-col gap-6 relative overflow-hidden group"
          >
            {/* Corner Glow */}
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:w-32 group-hover:h-32 group-hover:bg-primary/20 transition-all duration-300" />

            {/* Header */}
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center border border-white/5 group-hover:border-primary/30 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all duration-300">
                <span
                  className={`material-symbols-outlined material-symbols-filled ${cert.iconColor || "text-primary"} text-[28px] group-hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)] transition-all duration-300`}
                >
                  {cert.icon || "verified"}
                </span>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-on-background group-hover:text-primary transition-colors duration-200">
                  {cert.title}
                </h3>
                <p className="text-sm text-on-surface-variant">{cert.issuer}</p>
              </div>
            </div>

            {/* Tags */}
            {cert.tags && cert.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 relative z-10">
                {cert.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="skill-tag px-3 py-1 rounded-full group-hover:bg-primary/20 group-hover:text-primary group-hover:border-primary/40 transition-colors duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Description */}
            {cert.description && (
              <p className="text-base text-on-surface-variant flex-grow leading-relaxed relative z-10">
                {cert.description}
              </p>
            )}

            {/* Footer */}
            <div className="flex justify-between items-center mt-auto pt-4 border-t border-white/5 group-hover:border-primary/20 relative z-10 transition-colors duration-300">
              <span className="text-xs font-semibold tracking-widest uppercase text-tertiary-fixed-dim">
                {cert.issued}
              </span>
              <a href={cert.verifyLink || "#"} className="btn-outline px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase group-hover:bg-primary group-hover:text-on-primary group-hover:border-primary group-hover:shadow-[0_0_15px_rgba(6,182,212,0.6)] transition-all duration-300">
                View Certificate
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
