import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "How We Work", href: "#how-we-work" },
  { label: "Projects", href: "#projects" },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className="section-dark border-t border-white/[0.06]"
    >
      <div className="container-xl">
        {/* Main footer content */}
        <div className="py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8">
                <Image
                  src="/logo-white.svg"
                  alt="LEAGUE Consultancy"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-white text-sm font-700 tracking-[0.1em] uppercase">
                LEAGUE CONSULTANCY
              </span>
            </div>
            <p className="text-[#64748B] text-xs tracking-[0.15em] uppercase mb-5">
              AI · Software · Robotics · Engineering
            </p>
            <p className="text-[#94A3B8] text-sm leading-relaxed max-w-sm mb-6">
              Custom technology solutions engineered across AI, software,
              computer vision, robotics, IoT and mechanical engineering.
            </p>
            <div className="space-y-2">
              <a
                href="mailto:info@leagueconsultancy.com"
                className="flex items-center gap-2 text-[#94A3B8] hover:text-[#38BDF8] text-sm transition-colors duration-200"
                aria-label="Email LEAGUE Consultancy"
              >
                <span aria-hidden="true">↗</span>
                info@leagueconsultancy.com
              </a>
              <p className="text-[#64748B] text-sm flex items-center gap-2">
                <span aria-hidden="true" className="text-[#94A3B8]">📍</span>
                Ahmedabad · India · Worldwide
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[#64748B] text-xs tracking-[0.15em] uppercase mb-5 font-600">
              Navigation
            </p>
            <nav aria-label="Footer navigation">
              <ul role="list" className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[#94A3B8] hover:text-white text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={11}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Capabilities quick-nav */}
          <div>
            <p className="text-[#64748B] text-xs tracking-[0.15em] uppercase mb-5 font-600">
              Disciplines
            </p>
            <nav aria-label="Solutions navigation">
              <ul role="list" className="space-y-3">
                {[
                  { label: "AI & Intelligent Systems", href: "#services" },
                  { label: "Computer Vision", href: "#services" },
                  { label: "Software & Web", href: "#services" },
                  { label: "Robotics & Automation", href: "#services" },
                  { label: "IoT & IIoT", href: "#services" },
                  { label: "Mechanical Engineering", href: "#services" },
                  { label: "3D Printing & Prototyping", href: "#services" },
                  { label: "RAG & LLM Systems", href: "#services" },
                  { label: "Digital Twins", href: "#services" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[#94A3B8] hover:text-white text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[#64748B] text-xs">
            © 2026 LEAGUE Consultancy. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-[#64748B]">
            <Link
              href="/privacy-policy"
              className="hover:text-[#38BDF8] transition-colors"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/terms-of-service"
              className="hover:text-[#38BDF8] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
          <p className="text-[#64748B] text-xs">
            Ahmedabad, Gujarat, India
          </p>
        </div>
      </div>
    </footer>
  );
}
