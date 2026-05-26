"use client";

import Link from "next/link";

const socialLinks = [
  { icon: "mail", label: "Email", href: "#" },
  { icon: "phone", label: "Phone", href: "#" },
  { icon: "code_blocks", label: "GitHub", href: "#" },
  { icon: "work", label: "LinkedIn", href: "#" },
];

export function Footer() {
  return (
    <footer
      className="w-full py-16 sm:py-20 bg-background border-t border-white/10 relative z-10"
      id="contact"
    >
      <div className="flex flex-col md:flex-row justify-between items-center max-w-[1280px] mx-auto px-6 sm:px-8 gap-8">
        <div className="flex flex-col gap-2 items-center md:items-start">
          <span className="text-xs font-semibold tracking-widest uppercase text-on-surface-variant">
            © 2024 Thanaphat Yodda. All rights reserved.
          </span>
          <span className="text-sm text-on-surface-variant opacity-70">
            Designed &amp; Built by Thanaphat Yodda
          </span>
        </div>
        <div className="flex gap-6 sm:gap-8">
          {socialLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group"
              id={`footer-${link.label.toLowerCase()}`}
            >
              <span className="material-symbols-outlined group-hover:scale-110 transition-transform">
                {link.icon}
              </span>
              <span className="text-base hidden sm:inline">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
