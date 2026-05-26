"use client";

import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

/* ═══════════════════════════════════════════════════════════
   CONTACT PAGE
   ═══════════════════════════════════════════════════════════ */

export default function ContactPage() {
  return (
    <>
      {/* ─── Ambient Background Blobs ─── */}
      <div className="blob w-[600px] h-[600px] bg-primary/10 -top-[100px] -left-[100px] animate-pulse-glow" />
      <div
        className="blob w-[500px] h-[500px] bg-secondary-container/10 bottom-[10%] -right-[50px] animate-pulse-glow"
        style={{ animationDelay: "2s" }}
      />

      {/* ─── Navigation ─── */}
      <Navigation />

      {/* ─── Main Content ─── */}
      <main className="max-w-[1280px] mx-auto px-6 sm:px-8 pt-32 pb-20 relative z-10">
        <HeroSection />

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <ContactFormSection />
          <SidebarSection />
        </div>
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
    <section className="mb-16 text-center md:text-left">
      <span className="inline-block text-xs font-semibold tracking-[0.1em] uppercase text-primary mb-4">
        AVAILABLE FOR COLLABORATION
      </span>
      <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-tight text-on-surface mb-6 max-w-2xl">
        Let&apos;s Build Something <span className="text-primary italic">Together</span>
      </h1>
      <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed mx-auto md:mx-0">
        Have a vision for a project or just want to discuss the latest in
        software architecture? My inbox is always open for innovators and
        creators.
      </p>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   CONTACT FORM SECTION
   ═══════════════════════════════════════════════════════════ */

function ContactFormSection() {
  return (
    <div className="lg:col-span-8">
      <div className="glass-card p-8 md:p-10 rounded-xl relative overflow-hidden group">
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
        
        <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold tracking-[0.1em] text-on-surface-variant uppercase">
                FULL NAME
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full bg-surface-container-low/50 border border-outline/20 rounded-lg p-4 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all placeholder:text-on-surface-variant/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold tracking-[0.1em] text-on-surface-variant uppercase">
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full bg-surface-container-low/50 border border-outline/20 rounded-lg p-4 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all placeholder:text-on-surface-variant/50"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-semibold tracking-[0.1em] text-on-surface-variant uppercase">
              SUBJECT
            </label>
            <input
              type="text"
              placeholder="Inquiry about full-stack development"
              className="w-full bg-surface-container-low/50 border border-outline/20 rounded-lg p-4 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all placeholder:text-on-surface-variant/50"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-semibold tracking-[0.1em] text-on-surface-variant uppercase">
              MESSAGE
            </label>
            <textarea
              placeholder="Tell me about your project..."
              rows={6}
              className="w-full bg-surface-container-low/50 border border-outline/20 rounded-lg p-4 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all placeholder:text-on-surface-variant/50 resize-none"
            />
          </div>
          
          <button
            type="submit"
            className="w-full md:w-auto px-10 py-4 bg-gradient-to-r from-primary to-secondary text-on-primary-container font-bold rounded-lg shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:scale-[1.02] active:scale-95 transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SIDEBAR SECTION
   ═══════════════════════════════════════════════════════════ */

function SidebarSection() {
  return (
    <div className="lg:col-span-4 space-y-6 lg:space-y-8">
      {/* Direct Reach Out Card */}
      <div className="glass-card p-8 rounded-xl border border-primary/20">
        <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-on-surface mb-6">
          Reach Out Directly
        </h3>
        <div className="space-y-8">
          {/* Email */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary border border-primary/20 shrink-0">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>
                mail
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.1em] text-on-surface-variant uppercase mb-1">
                EMAIL ME
              </p>
              <a
                href="mailto:hello@thanaphat.dev"
                className="text-on-surface hover:text-primary transition-colors font-medium"
              >
                hello@thanaphat.dev
              </a>
            </div>
          </div>
          
          {/* Location */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary border border-primary/20 shrink-0">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>
                location_on
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.1em] text-on-surface-variant uppercase mb-1">
                LOCATION
              </p>
              <p className="text-on-surface font-medium">Bangkok, Thailand</p>
            </div>
          </div>
          
          {/* Social Channels */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary border border-primary/20 shrink-0">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>
                public
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.1em] text-on-surface-variant uppercase mb-1">
                SOCIAL CHANNELS
              </p>
              <div className="flex gap-4 mt-2">
                <a
                  href="#"
                  className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-xl">terminal</span>
                  <span className="font-medium">GitHub</span>
                </a>
                <a
                  href="#"
                  className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-xl">link</span>
                  <span className="font-medium">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Asset / Map Representation */}
      <div className="glass-card rounded-xl overflow-hidden relative group aspect-square lg:aspect-auto h-64 border border-outline/10">
        <Image
          src="https://lh3.googleusercontent.com/aida/ADBb0uh-FHF-bOayDcQuudxuJq5a_--j_q2s1wTWy77OiwBApMigsbwMyvrgyQTbX2tPtrrK8FlcajCFfG7WpitHW6ujQkmpxYn20IX_i2_Y4tZfe2ZTCXFW0AlVpMVt3PCdr8M6_va4aoc0cTCSRbKpK2cZdSpscA4zq5sAYkzTRqN0NdQ_h6MxUnmBalWuaf-O74FOMOi0vFzfr5sNgCITUeofUV4LmV7ZMt2_eg_SLecAHJ_AiUa_r-F7cRo6O1BPE5NSutfoYu8Mwg"
          alt="Bangkok Location Map"
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
        <div className="absolute bottom-4 left-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">location_on</span>
          <span className="text-xs font-semibold tracking-[0.1em] text-on-surface uppercase">
            Bangkok, TH
          </span>
        </div>
      </div>
    </div>
  );
}
