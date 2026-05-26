"use client";

import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

/* ═══════════════════════════════════════════════════════════
   DATA CONSTANTS
   ═══════════════════════════════════════════════════════════ */

const JOURNEY_CARDS = [
  {
    icon: "database",
    title: "Foundations in Logic",
    description:
      "Starting with ASP.NET Core, I developed a deep appreciation for structured data and performance-critical logic. Managing complex relational databases taught me that the backbone of any great application is a resilient data layer.",
  },
  {
    icon: "layers",
    title: "The Shift to Full-Stack",
    description:
      "I realized that a truly impactful developer understands the entire lifecycle of a request. This led me to bridge the gap between heavy backend processing and the user\u0027s browser, adopting modern frontend frameworks to deliver complete, high-performance web applications.",
  },
  {
    icon: "psychology",
    title: "Problem-Solving Mindset",
    description:
      "Today, I view technology as a toolset for solving human problems. My transition wasn\u0027t just about learning new syntax\u2014it was about evolving into a holistic thinker who considers user experience as much as server response times.",
  },
];

const PHILOSOPHY_CARDS = [
  {
    icon: "shield",
    iconColor: "text-primary",
    bgColor: "bg-primary/10",
    hoverBg: "group-hover:bg-primary/20",
    title: "Engineering Resilience",
    description:
      "Building systems that don\u0027t just work, but fail gracefully and recover autonomously. Reliability is non-negotiable.",
  },
  {
    icon: "hub",
    iconColor: "text-secondary",
    bgColor: "bg-secondary/10",
    hoverBg: "group-hover:bg-secondary/20",
    title: "Holistic Thinking",
    description:
      "Understanding how each component interacts within the broader ecosystem to create harmonious and efficient workflows.",
  },
  {
    icon: "person_pin",
    iconColor: "text-primary",
    bgColor: "bg-primary/10",
    hoverBg: "group-hover:bg-primary/20",
    title: "User-Centric Design",
    description:
      "Technical excellence is meaningless if it doesn\u0027t translate into an intuitive and empowering experience for the end user.",
  },
];

const BEYOND_CODE = [
  {
    icon: "groups",
    title: "Tech Community",
    description:
      "Active participant in developer circles, believing that sharing knowledge is the fastest way to collective growth.",
  },
  {
    icon: "auto_stories",
    title: "Continuous Learning",
    description:
      "Always exploring the next frontier, whether it\u0027s AI integration, edge computing, or new architectural patterns.",
  },
  {
    icon: "sports_esports",
    title: "Creative Balance",
    description:
      "When I\u0027m not architecting systems, you\u0027ll find me exploring digital art or immersing myself in narrative-driven gaming experiences.",
  },
];

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida/ADBb0uh-FHF-bOayDcQuudxuJq5a_--j_q2s1wTWy77OiwBApMigsbwMyvrgyQTbX2tPtrrK8FlcajCFfG7WpitHW6ujQkmpxYn20IX_i2_Y4tZfe2ZTCXFW0AlVpMVt3PCdr8M6_va4aoc0cTCSRbKpK2cZdSpscA4zq5sAYkzTRqN0NdQ_h6MxUnmBalWuaf-O74FOMOi0vFzfr5sNgCITUeofUV4LmV7ZMt2_eg_SLecAHJ_AiUa_r-F7cRo6O1BPE5NSutfoYu8Mwg";

const GALLERY_IMAGES = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-7hvZq-TqwsnOQxfH9lUrHY3cTGd6teCLB1VVpbVJvzFqLquf_q6Di-6d2Wgs_CCdnv17QgBtCoZkWdTcPCcQmwXIhjkaLqTcZSbs-bBQtCh3w2ODoF7Gw8V-_8zgS9OWPVpjPSfFBnp1oqImMxDj1PUJrCA76hKeY4GBPtv1gKNMdl9DFa6WACpJMg2r_9jTD47sDhd-C_zRJKOrXZP_xR0mj5_CWX0A8eyC1wf0u7WDGx7t7N2BfcXBccQAv6GyIWdPJGb4pVQ",
    alt: "Cybersecurity aesthetic",
    aspect: "aspect-square",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsVbPhotnZEJp0cyeTwA11MT3k-DyJm-GJ-_dN4-TeGIFZWq53t5nW-g4710dVenfDK6y4LRSS9Tjvsgutz8ZXIgSCd4JvAmSpjuX_YbYu7I_txTZNDRwg4DzQtZyMXfeBRydDA1AQqxhekHX9hFxVdOJomloRjljD8xb-3rH5860bq8a17ei5vY9RBiUIjJY0ratmcWhsDZ4_wbU-YFT4NvLyTVw7N-b1AIG4o-kGJbcFdOheY2pU066M5QufM3FNb2SfH28XCDw",
    alt: "Global connectivity",
    aspect: "aspect-video",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUMjf_vbilaTRSV2tIk-hnQRiUx2MJ_xtnatP-flMSDgagGkVmKGka5mntFQJiMgkTgmE2XSnruh3GQKPFZ3_77GMWzwhkr7VlQWqZolE8xJS8y8qN1fiX7t9FFC3lkx-Vp_PWYbrRMPe86OIIsbF1MqoiuXKx2ThwBNpWIDFRnG9wwNvzZQsKWmxbjuaSXl7XDQKNeuDOpaFmQVdD4Dl1DIjv77vo-RR0nkc-mM3EE_3199x5HWdgRhIxKytQkvFn3FT7rWnlClQ",
    alt: "Clean desk setup",
    aspect: "aspect-[3/4]",
  },
];

const TECH_TAGS = ["C# / .NET Core", "SQL Server", "Cloud Architecture"];

/* ═══════════════════════════════════════════════════════════
   ABOUT PAGE
   ═══════════════════════════════════════════════════════════ */

export default function AboutPage() {
  return (
    <>
      {/* ─── Ambient Background Blobs ─── */}
      <div className="blob w-[600px] h-[600px] bg-primary/20 -top-[100px] -left-[100px] animate-pulse-glow" />
      <div className="blob w-[500px] h-[500px] bg-secondary/20 bottom-[10%] -right-[50px] animate-pulse-glow" style={{ animationDelay: "2s" }} />

      {/* ─── Navigation ─── */}
      <Navigation />

      {/* ─── Main Content ─── */}
      <main className="max-w-[1280px] mx-auto px-6 sm:px-8 pt-32 pb-20 flex flex-col gap-0 relative z-10">
        <HeroSection />
        <JourneySection />
        <PhilosophySection />
        <BeyondCodeSection />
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
      className="py-16 md:py-20 flex flex-col md:flex-row items-center gap-12 lg:gap-16"
      id="about-hero"
    >
      {/* Text Content */}
      <div className="flex-1 space-y-6">
        <span className="inline-block text-xs font-semibold tracking-[0.1em] uppercase text-primary bg-primary/10 px-4 py-2 rounded-full">
          FULL-STACK DEVELOPER
        </span>
        <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-tight text-on-surface">
          Architecting Digital{" "}
          <span className="text-primary">Ecosystems</span> with Precision.
        </h1>
        <p className="text-lg text-on-surface-variant leading-relaxed max-w-xl">
          I am Thanaphat Yodda, a developer dedicated to building resilient,
          scalable, and user-centric software solutions. From robust backend
          architectures to fluid frontend experiences.
        </p>
        <div className="flex flex-wrap gap-4 pt-4">
          <Link
            href="/#contact"
            className="btn-primary px-8 py-4 rounded-xl text-lg font-bold flex items-center gap-2"
            id="about-cta-contact"
          >
            Get In Touch
          </Link>
          <Link
            href="/#projects"
            className="btn-outline px-8 py-4 rounded-xl text-lg font-bold"
            id="about-cta-projects"
          >
            View Projects
          </Link>
        </div>
      </div>

      {/* Hero Image */}
      <div className="flex-1 relative group">
        <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative rounded-2xl overflow-hidden border border-white/10 glass-card">
          <Image
            src={HERO_IMAGE}
            alt="Professional developer workspace"
            width={640}
            height={480}
            className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
            priority
          />
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   MY JOURNEY SECTION
   ═══════════════════════════════════════════════════════════ */

function JourneySection() {
  return (
    <section className="py-16 md:py-20" id="journey">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left — Sticky Title */}
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <h2 className="section-heading text-3xl lg:text-4xl text-on-surface mb-6">
            The Path of <span className="text-primary">Evolution</span>
          </h2>
          <p className="text-lg text-on-surface-variant leading-relaxed">
            My career began in the rigorous world of enterprise backend
            engineering, where I mastered the art of building dependable systems
            using C# and SQL Server.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {TECH_TAGS.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-surface-container-high rounded-lg text-secondary font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right — Journey Cards */}
        <div className="lg:col-span-7 space-y-8">
          {JOURNEY_CARDS.map((card) => (
            <div
              key={card.title}
              className="glass-card p-8 rounded-2xl relative overflow-hidden"
              id={`journey-${card.title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {/* Background Icon */}
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <span className="material-symbols-outlined text-6xl">
                  {card.icon}
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-xl lg:text-2xl font-semibold text-on-surface mb-4">
                {card.title}
              </h3>
              <p className="text-on-surface-variant leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   ARCHITECTURAL PHILOSOPHY SECTION
   ═══════════════════════════════════════════════════════════ */

function PhilosophySection() {
  return (
    <section className="py-16 md:py-20" id="philosophy">
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="section-heading text-3xl lg:text-4xl text-on-surface">
          Architectural <span className="text-primary">Philosophy</span>
        </h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto mt-4 leading-relaxed">
          The core principles that guide every line of code I write and every
          system I design.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PHILOSOPHY_CARDS.map((card) => (
          <div
            key={card.title}
            className="glass-card p-10 rounded-3xl flex flex-col items-center text-center group transition-all duration-300"
            id={`philosophy-${card.title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div
              className={`w-16 h-16 rounded-2xl ${card.bgColor} flex items-center justify-center mb-6 ${card.hoverBg} transition-colors`}
            >
              <span
                className={`material-symbols-outlined ${card.iconColor} text-4xl`}
              >
                {card.icon}
              </span>
            </div>
            <h3 className="font-[family-name:var(--font-heading)] text-xl lg:text-2xl font-semibold text-on-surface mb-4">
              {card.title}
            </h3>
            <p className="text-on-surface-variant leading-relaxed">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   BEYOND THE CODE SECTION
   ═══════════════════════════════════════════════════════════ */

function BeyondCodeSection() {
  return (
    <section className="py-16 md:py-20" id="beyond">
      <div className="glass-card rounded-[32px] sm:rounded-[40px] p-8 sm:p-12 overflow-hidden relative">
        {/* Corner Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -mr-32 -mt-32" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="section-heading text-3xl lg:text-4xl text-on-surface mb-8">
              Beyond the <span className="text-primary">Code</span>
            </h2>
            <div className="space-y-8">
              {BEYOND_CODE.map((item) => (
                <div key={item.title} className="flex gap-6">
                  <div className="shrink-0 w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-on-surface mb-1">
                      {item.title}
                    </h4>
                    <p className="text-on-surface-variant leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Column 1: square + video */}
            <div className="space-y-4 pt-8">
              <div className="aspect-square glass-card rounded-2xl overflow-hidden relative">
                <Image
                  src={GALLERY_IMAGES[0].src}
                  alt={GALLERY_IMAGES[0].alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="aspect-video glass-card rounded-2xl overflow-hidden relative">
                <Image
                  src={GALLERY_IMAGES[1].src}
                  alt={GALLERY_IMAGES[1].alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
            {/* Column 2: tall portrait */}
            <div className="space-y-4">
              <div className="aspect-[3/4] glass-card rounded-2xl overflow-hidden relative">
                <Image
                  src={GALLERY_IMAGES[2].src}
                  alt={GALLERY_IMAGES[2].alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
