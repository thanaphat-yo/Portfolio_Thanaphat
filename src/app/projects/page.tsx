import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { client } from "@/sanity/lib/client";
import { projectsQuery } from "@/sanity/lib/queries";

/* ═══════════════════════════════════════════════════════════
   PROJECTS PAGE
   ═══════════════════════════════════════════════════════════ */

export default function ProjectsPage() {
  return (
    <>
      {/* ─── Ambient Background Blobs ─── */}
      <div className="blob w-[600px] h-[600px] bg-primary/20 -top-[100px] -left-[100px] animate-pulse-glow" />
      <div
        className="blob w-[500px] h-[500px] bg-secondary/20 bottom-[10%] -right-[50px] animate-pulse-glow"
        style={{ animationDelay: "2s" }}
      />

      {/* ─── Navigation ─── */}
      <Navigation />

      {/* ─── Main Content ─── */}
      <main className="max-w-[1280px] mx-auto px-6 sm:px-8 pt-32 pb-20 flex flex-col gap-12 relative z-10">
        <HeaderSection />
        <ProjectsGrid />
        <CtaSection />
      </main>

      {/* ─── Footer ─── */}
      <Footer />
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   HEADER SECTION
   ═══════════════════════════════════════════════════════════ */

function HeaderSection() {
  return (
    <header className="mb-8 text-center md:text-left">
      <div className="flex flex-col md:flex-row items-end justify-between gap-8">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-semibold tracking-[0.1em] uppercase text-primary mb-4">
            Architecting Digital Solutions
          </span>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-tight text-on-surface mb-6">
            Portfolio of Innovation
          </h1>
          <p className="text-lg text-on-surface-variant leading-relaxed">
            Explore a curated selection of scalable systems and industrial-grade
            applications engineered to solve complex lifecycle challenges and
            high-concurrency demands.
          </p>
        </div>
        <div className="flex gap-4 mb-2 hidden md:flex">
          <div className="w-12 h-1 bg-primary rounded-full" />
          <div className="w-4 h-1 bg-outline/20 rounded-full" />
          <div className="w-4 h-1 bg-outline/20 rounded-full" />
        </div>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROJECTS GRID SECTION
   ═══════════════════════════════════════════════════════════ */

async function ProjectsGrid() {
  const projects = await client.fetch(projectsQuery);

  if (!projects?.length) return null;

  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project: any) => {
          if (project.layout === "wide") {
            return <WideProjectCard key={project._id} project={project} />;
          }
          return <NormalProjectCard key={project._id} project={project} />;
        })}
      </div>
    </section>
  );
}

function NormalProjectCard({ project }: { project: any }) {
  const isFeatured = project.isFeatured;
  return (
    <div
      className={`glass-card rounded-xl overflow-hidden flex flex-col group hover:scale-[1.02] transition-transform duration-300 relative ${
        isFeatured
          ? "shadow-[0_0_30px_rgba(6,182,212,0.2)] border-primary/40 dark:shadow-[0_0_30px_rgba(76,215,246,0.15)] dark:border-[rgba(76,215,246,0.3)]"
          : ""
      }`}
      id={project.slug}
    >
      {/* Image Container */}
      <div className="h-56 relative overflow-hidden">
        {project.image && (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        )}
        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
            {project.tags.map((tag: string) => (
              <span
                key={tag}
                className={`px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase backdrop-blur-md border ${
                  isFeatured
                    ? "bg-primary/20 text-primary border-primary/30"
                    : "bg-surface-container-highest/80 text-secondary border-transparent"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        {/* Badge */}
        {project.badge && (
          <div className="absolute top-4 right-4 bg-primary text-on-primary-container text-[10px] font-bold px-2 py-1 rounded tracking-tighter uppercase">
            {project.badge}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col flex-grow">
        <h3
          className={`font-[family-name:var(--font-heading)] text-2xl font-semibold mb-3 ${
            isFeatured ? "text-primary" : "text-on-surface"
          }`}
        >
          {project.title}
        </h3>
        <p className="text-on-surface-variant mb-6 flex-grow leading-relaxed">
          {project.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <Link
            href={project.link || "#"}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold hover:brightness-110 transition-all ${
              isFeatured
                ? "bg-gradient-to-r from-primary-container to-secondary-container text-on-primary-container"
                : "bg-primary-container text-on-primary-container"
            }`}
          >
            View Details
            <span className="material-symbols-outlined text-[18px]">
              arrow_forward
            </span>
          </Link>
          {project.github && (
            <a
              href={project.github}
              className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors flex items-center justify-center"
              title="Source Code"
            >
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: isFeatured ? '"FILL" 1' : '"FILL" 0' }}
              >
                code
              </span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function WideProjectCard({ project }: { project: any }) {
  return (
    <div className="glass-card rounded-xl overflow-hidden flex flex-col md:flex-row group lg:col-span-3 hover:scale-[1.01] transition-transform duration-300" id={project.slug}>
      <div className="md:w-2/5 h-64 md:h-auto relative overflow-hidden">
        {project.image && (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {project.tags && project.tags.length > 0 && (
          <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
            {project.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-surface-container-highest/80 backdrop-blur-md text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="p-8 md:p-12 flex flex-col justify-center flex-grow w-full md:w-3/5">
        {project.category && (
          <span className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
            {project.category}
          </span>
        )}
        <h3 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-on-surface mb-4">
          {project.title}
        </h3>
        <p className="text-lg text-on-surface-variant mb-8 max-w-xl leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <Link
            href={project.link || "#"}
            className="flex items-center gap-2 bg-primary-container text-on-primary-container px-8 py-3 rounded-lg font-bold hover:brightness-110 transition-all"
          >
            View Details
            <span className="material-symbols-outlined text-[20px]">
              arrow_forward
            </span>
          </Link>
          {project.github && (
            <a
              href={project.github}
              className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-medium"
            >
              <span className="material-symbols-outlined">code</span>
              Source Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   CTA SECTION
   ═══════════════════════════════════════════════════════════ */

function CtaSection() {
  return (
    <section className="mt-16">
      <div className="glass-card rounded-3xl p-12 md:p-20 text-center relative overflow-hidden border-primary/20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
        <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-on-surface mb-6 relative z-10">
          Have a project in mind?
        </h2>
        <p className="text-lg text-on-surface-variant mb-10 max-w-2xl mx-auto relative z-10 leading-relaxed">
          I am always looking for opportunities to build high-performance,
          scalable systems and solve challenging technical problems.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
          <Link
            href="/#contact"
            className="bg-primary text-on-primary-fixed font-bold px-10 py-4 rounded-xl hover:scale-105 transition-transform"
          >
            Get in Touch
          </Link>
          <a
            href="#"
            className="bg-surface-variant/50 backdrop-blur text-on-surface font-bold px-10 py-4 rounded-xl border border-white/10 hover:bg-surface-variant/80 transition-all"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
