import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { client } from "@/sanity/lib/client";
import { certificationsQuery, workshopsQuery } from "@/sanity/lib/queries";

/* ═══════════════════════════════════════════════════════════
   TRAINING & CERTIFICATIONS PAGE
   ═══════════════════════════════════════════════════════════ */

export default function TrainingPage() {
  return (
    <>
      {/* ─── Ambient Background ─── */}
      <div className="fixed w-[60vw] h-[60vh] rounded-full blur-[120px] -z-10 opacity-15 pointer-events-none -top-[10%] -left-[10%] bg-[#06b6d4]" />
      <div className="fixed w-[60vw] h-[60vh] rounded-full blur-[120px] -z-10 opacity-15 pointer-events-none -bottom-[10%] -right-[10%] bg-[#818cf8]" />

      {/* ─── Navigation ─── */}
      <Navigation />

      {/* ─── Main Content ─── */}
      <main className="max-w-[1280px] mx-auto px-6 sm:px-8 pt-32 pb-20 relative z-10 overflow-x-hidden">
        <HeroSection />
        <CoreCertificationsSection />
        <WorkshopsSection />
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
    <section className="py-20 text-center relative">
      <div className="absolute inset-0 flex items-center justify-center -z-10 opacity-20">
        <span
          className="material-symbols-outlined text-[20rem] text-primary select-none"
          style={{ fontVariationSettings: '"FILL" 0' }}
        >
          school
        </span>
      </div>
      <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-on-surface mb-6">
        Lifelong Learning &amp; <span className="text-primary">Mastery</span>
      </h1>
      <p className="text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
        Commitment to continuous professional growth through rigorous
        certification programs and specialized technical training. Building the
        future one credential at a time.
      </p>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   CORE CERTIFICATIONS SECTION
   ═══════════════════════════════════════════════════════════ */

async function CoreCertificationsSection() {
  const certifications = await client.fetch(certificationsQuery);

  if (!certifications?.length) return null;

  return (
    <section className="pb-20">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-semibold text-on-surface">
          Core Certifications
        </h2>
        <div className="h-[1px] flex-grow bg-white/10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert: any) => (
          <div
            key={cert._id}
            className={`glass-card rounded-xl overflow-hidden group transition-all duration-300 hover:scale-[1.02] ${
              cert.isFeatured
                ? "shadow-[0_0_25px_rgba(76,215,246,0.2)] border-primary/40 dark:shadow-[0_0_25px_rgba(76,215,246,0.2)] dark:border-[rgba(76,215,246,0.4)]"
                : "hover:border-white/30"
            }`}
          >
            {/* Visual Header */}
            {cert.isFeatured ? (
              <div className="h-48 overflow-hidden relative">
                {cert.image && (
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60" />
                <div className="absolute top-4 right-4 bg-primary/20 backdrop-blur-md border border-primary/30 text-primary px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase">
                  LATEST
                </div>
              </div>
            ) : (
              <div className="h-48 bg-surface-container-high flex items-center justify-center p-12">
                <span
                  className={`material-symbols-outlined text-[8rem] text-on-surface-variant/30 ${cert.iconColor || ""}`}
                  style={{ fontVariationSettings: '"FILL" 0' }}
                >
                  {cert.icon || "workspace_premium"}
                </span>
              </div>
            )}

            {/* Content */}
            <div className="p-6 flex flex-col h-[calc(100%-12rem)]">
              <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-on-surface mb-2">
                {cert.title}
              </h3>
              <p className="text-primary font-medium mb-4">{cert.issuer}</p>

              <div className="flex items-center text-on-surface-variant text-sm mb-6">
                <span className="material-symbols-outlined mr-2 text-base">
                  calendar_today
                </span>
                {cert.issued} {cert.expires && `• ${cert.expires}`}
              </div>

              {cert.tags && cert.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-8 flex-grow">
                  {cert.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="bg-secondary-container/30 text-secondary text-xs px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between mt-auto">
                <a
                  href={cert.verifyLink || "#"}
                  className={`px-4 py-2 rounded-lg font-bold text-sm transition-all text-center ${
                    cert.isFeatured
                      ? "bg-primary text-on-primary hover:scale-105"
                      : "border border-outline text-on-surface hover:bg-white/5"
                  }`}
                >
                  View Certificate
                </a>
                <span
                  className={`text-sm flex items-center transition-colors ${
                    cert.isFeatured
                      ? "text-primary"
                      : "text-on-surface-variant"
                  }`}
                >
                  {cert.verifyId ? cert.verifyId : "Verify"}
                  <span className="material-symbols-outlined ml-1 text-sm">
                    {cert.verifyId ? "content_copy" : "open_in_new"}
                  </span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   WORKSHOPS SECTION
   ═══════════════════════════════════════════════════════════ */

async function WorkshopsSection() {
  const workshops = await client.fetch(workshopsQuery);

  if (!workshops?.length) return null;

  return (
    <section className="pb-20">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-semibold text-on-surface">
          Workshops &amp; specialized Training
        </h2>
        <div className="h-[1px] flex-grow bg-white/10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {workshops.map((workshop: any) => (
          <div
            key={workshop._id}
            className="glass-card p-6 rounded-xl flex gap-6 items-start hover:bg-white/5 transition-colors"
          >
            <div className="w-16 h-16 rounded-lg bg-surface-container-highest flex items-center justify-center flex-shrink-0 border border-white/5">
              <span className="material-symbols-outlined text-primary text-3xl">
                {workshop.icon || "terminal"}
              </span>
            </div>
            <div className="w-full">
              <div className="flex justify-between items-start mb-1 gap-2">
                <h4 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-on-surface leading-tight">
                  {workshop.title}
                </h4>
                <span className="text-xs font-semibold tracking-widest text-on-surface-variant uppercase shrink-0 mt-1">
                  {workshop.date}
                </span>
              </div>
              <p className="text-primary mb-3 font-medium">
                {workshop.provider}
              </p>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                {workshop.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
