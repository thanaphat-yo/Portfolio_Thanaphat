import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { client } from "@/sanity/lib/client";
import { experienceQuery } from "@/sanity/lib/queries";

/* ═══════════════════════════════════════════════════════════
   EXPERIENCE PAGE
   ═══════════════════════════════════════════════════════════ */

export default function ExperiencePage() {
  return (
    <>
      {/* ─── Ambient Background Blobs ─── */}
      <div className="blob w-[600px] h-[600px] bg-primary/20 -top-[100px] -left-[100px] animate-pulse-glow" />
      <div
        className="blob w-[500px] h-[500px] bg-secondary-container/20 bottom-[10%] -right-[50px] animate-pulse-glow"
        style={{ animationDelay: "2s" }}
      />

      {/* ─── Navigation ─── */}
      <Navigation />

      {/* ─── Main Content ─── */}
      <main className="max-w-[1280px] mx-auto px-6 sm:px-8 pt-32 pb-20 flex flex-col relative z-10">
        <HeaderSection />
        <TimelineSection />
        <ResumeCtaSection />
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
    <section className="mb-20 text-center md:text-left">
      <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-tight text-on-surface mb-6">
        Professional Journey
      </h1>
      <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
        Architecting scalable solutions and engineering robust software
        ecosystems. A timeline of technological evolution and professional growth.
      </p>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   TIMELINE SECTION
   ═══════════════════════════════════════════════════════════ */

async function TimelineSection() {
  const experiences = await client.fetch(experienceQuery);

  if (!experiences?.length) return null;

  return (
    <div className="relative w-full pb-10">
      {/* Vertical Timeline Line (Desktop Only) */}
      <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-gradient-to-b from-primary to-secondary opacity-30" />

      {/* Experience List */}
      <div className="space-y-16">
        {experiences.map((exp: any) => (
          <ExperienceRow key={exp._id} experience={exp} />
        ))}
      </div>
    </div>
  );
}

function ExperienceRow({ experience }: { experience: any }) {
  const isRight = experience.isRightAligned;
  const isPrimary = experience.badgeVariant === "primary" || !experience.badgeVariant;

  const styleMap = {
    iconColor: isPrimary ? "text-primary" : "text-secondary",
    borderColor: isPrimary ? "border-primary" : "border-secondary",
    shadowColor: isPrimary
      ? "shadow-[0_0_15px_rgba(6,182,212,0.5)] dark:shadow-[0_0_15px_rgba(76,215,246,0.5)]"
      : "shadow-[0_0_15px_rgba(47,58,163,0.5)] dark:shadow-[0_0_15px_rgba(189,194,255,0.5)]",
    gradientBg: isPrimary
      ? "bg-gradient-to-br from-primary/20 to-primary-container/20"
      : "bg-gradient-to-br from-primary/20 to-secondary-container/20",
  };

  return (
    <div className="relative flex flex-col md:flex-row items-center justify-between w-full group">
      {/* ─── Left Column (Image or Card) ─── */}
      <div className={`md:w-5/12 w-full ${isRight ? "order-1" : "order-2 md:order-1"}`}>
        {isRight ? (
          // Visual element for Right Aligned Card (Left Side)
          <div className="relative h-64 overflow-hidden rounded-xl border border-white/10 group-hover:border-primary/30 transition-all duration-300 mb-8 md:mb-0">
            <div className={`absolute inset-0 ${styleMap.gradientBg} flex items-center justify-center p-8 text-center`}>
              <span className="material-symbols-outlined text-[80px] text-primary/30">
                {experience.companyIcon || "terminal"}
              </span>
              <p className="absolute bottom-4 left-4 text-xs font-semibold tracking-widest uppercase text-primary/60">
                {experience.companyShort || experience.company}
              </p>
            </div>
          </div>
        ) : (
          // Content Card for Left Aligned Card (Left Side)
          <ExperienceCard experience={experience} isPrimary={isPrimary} />
        )}
      </div>

      {/* ─── Center Dot (Desktop Only) ─── */}
      <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center z-10">
        <div
          className={`w-12 h-12 rounded-full bg-surface border-2 ${styleMap.borderColor} flex items-center justify-center ${styleMap.shadowColor}`}
        >
          <span
            className={`material-symbols-outlined ${styleMap.iconColor}`}
            style={{ fontVariationSettings: '"FILL" 1' }}
          >
            {experience.icon || "work"}
          </span>
        </div>
      </div>

      {/* ─── Right Column (Card or Image) ─── */}
      <div className={`md:w-5/12 w-full ${isRight ? "order-2" : "order-1 md:order-2 mb-8 md:mb-0"}`}>
        {isRight ? (
          // Content Card for Right Aligned Card (Right Side)
          <ExperienceCard experience={experience} isPrimary={isPrimary} />
        ) : (
          // Visual element for Left Aligned Card (Right Side)
          <div className="w-full h-64 relative overflow-hidden rounded-xl border border-white/10 shadow-xl group">
            {experience.image ? (
              <Image
                src={experience.image}
                alt={experience.company}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            ) : (
              <div className={`absolute inset-0 ${styleMap.gradientBg} flex items-center justify-center p-8 text-center`}>
                <span className="material-symbols-outlined text-[80px] text-primary/30">
                  {experience.companyIcon || "terminal"}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ExperienceCard({ experience, isPrimary }: { experience: any; isPrimary: boolean }) {
  const cardHoverShadow = isPrimary
    ? "hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] dark:hover:shadow-[0_0_30px_rgba(76,215,246,0.2)]"
    : "hover:shadow-[0_0_30px_rgba(47,58,163,0.2)] dark:hover:shadow-[0_0_30px_rgba(189,194,255,0.2)]";
  const statusColor = isPrimary
    ? "text-primary bg-primary/10 border-primary/20"
    : "text-secondary bg-secondary/10 border-secondary/20";
  const iconColor = isPrimary ? "text-primary" : "text-secondary";

  return (
    <div
      className={`glass-card p-8 rounded-xl transition-all duration-300 ${cardHoverShadow} hover:scale-[1.02]`}
    >
      <div className="flex flex-wrap items-center justify-between mb-4">
        <span
          className={`text-xs font-semibold tracking-widest px-3 py-1 rounded-full border uppercase ${statusColor}`}
        >
          {experience.status}
        </span>
        <span className="text-on-surface-variant italic">
          {experience.duration}
        </span>
      </div>
      <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold mb-1 text-on-surface">
        {experience.role}
      </h3>
      <h4
        className={`font-[family-name:var(--font-heading)] text-xl font-semibold mb-4 ${iconColor}`}
      >
        {experience.company}
      </h4>
      {experience.description && (
        <p className="text-on-surface-variant mb-6 leading-relaxed">
          {experience.description}
        </p>
      )}
      {experience.achievements && experience.achievements.length > 0 && (
        <div className="space-y-3 mb-8">
          {experience.achievements.map((ach: string, i: number) => (
            <div key={i} className="flex items-start gap-3">
              <span
                className={`material-symbols-outlined mt-1 text-[20px] ${iconColor}`}
              >
                check_circle
              </span>
              <p className="text-on-surface-variant leading-relaxed">{ach}</p>
            </div>
          ))}
        </div>
      )}
      {experience.skills && experience.skills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {experience.skills.map((skill: string) => (
            <span
              key={skill}
              className="bg-surface-container-highest/80 backdrop-blur-md px-3 py-1 rounded text-xs font-semibold tracking-widest text-on-surface border border-white/5 uppercase"
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   RESUME CTA SECTION
   ═══════════════════════════════════════════════════════════ */

function ResumeCtaSection() {
  return (
    <section className="mt-32 text-center py-20 glass-card rounded-3xl relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/20 blur-[100px] rounded-full pointer-events-none" />
      <div className="relative z-10 px-6">
        <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-on-surface mb-4">
          Want the full overview?
        </h2>
        <p className="text-lg text-on-surface-variant mb-10 max-w-xl mx-auto leading-relaxed">
          Download my comprehensive resume for detailed technical specifications
          and a full project history.
        </p>
        <a
          href="#"
          className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-secondary text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 shadow-[0_4px_20px_rgba(0,104,122,0.3)] dark:shadow-[0_4px_20px_rgba(76,215,246,0.3)] group"
        >
          <span className="material-symbols-outlined group-hover:animate-bounce">
            download
          </span>
          Download Resume
        </a>
      </div>
    </section>
  );
}
