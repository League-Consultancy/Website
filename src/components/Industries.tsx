"use client";

import { useEffect, useRef } from "react";
import { Factory, GraduationCap, Package, Building2, Rocket, HeartPulse, type LucideIcon } from "lucide-react";
import type { Industry } from "@/data/industries";

const ICON_MAP: Record<string, LucideIcon> = {
  factory: Factory,
  "graduation-cap": GraduationCap,
  package: Package,
  "building-2": Building2,
  rocket: Rocket,
  "heart-pulse": HeartPulse,
};

function IndustryCard({ industry, index }: { industry: Industry; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transition = `opacity 0.6s ease ${index * 80}ms, transform 0.6s ease ${index * 80}ms`;
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  const Icon = ICON_MAP[industry.icon];

  return (
    <div
      ref={cardRef}
      className="card-dark p-6 group"
      style={{ opacity: 0, transform: "translateY(24px)" }}
    >
      <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#080B11] border border-white/[0.07] mb-5 group-hover:border-sky-500/30 group-hover:bg-sky-500/10 transition-all duration-300">
        {Icon && (
          <Icon
            size={18}
            className="text-[#94A3B8] group-hover:text-[#38BDF8] transition-colors duration-300"
            aria-hidden="true"
          />
        )}
      </div>

      <div className="accent-line mb-4" aria-hidden="true" />

      <h3 className="text-white font-700 text-base mb-2 tracking-[-0.01em]">
        {industry.name}
      </h3>

      <p className="text-[#94A3B8] text-sm leading-relaxed mb-4">
        {industry.description}
      </p>

      <ul className="space-y-1.5" role="list">
        {industry.examples.map((ex) => (
          <li key={ex} className="flex items-center gap-2 text-[#64748B] text-xs">
            <span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#38BDF8] shrink-0" />
            {ex}
          </li>
        ))}
      </ul>
    </div>
  );
}

interface IndustriesProps {
  industries: Industry[];
}

export default function Industries({ industries }: IndustriesProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = [headerRef.current, noteRef.current];
    els.forEach((el) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.style.transition = "opacity 0.7s ease, transform 0.7s ease";
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            observer.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(el);
    });
  }, []);

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="section-dark section-spacing scroll-mt-20 border-t border-white/[0.06]"
    >
      <div className="container-xl">
        {/* Header */}
        <div
          ref={headerRef}
          className="mb-14"
          style={{ opacity: 0, transform: "translateY(20px)" }}
        >
          <p className="text-eyebrow mb-4">Industries</p>
          <div className="grid lg:grid-cols-2 gap-8 items-end">
            <h2
              id="industries-heading"
              className="text-display-md text-white"
            >
              ENGINEERING ACROSS<br />INDUSTRIES
            </h2>
            <p className="text-[#94A3B8] text-base leading-relaxed max-w-md">
              Different industries. Different constraints. One engineering
              approach.
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {industries.map((ind, i) => (
            <IndustryCard key={ind.id} industry={ind} index={i} />
          ))}
        </div>

        {/* Note */}
        <div
          ref={noteRef}
          className="rounded-2xl border border-white/[0.07] bg-[#0E131D] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          style={{ opacity: 0, transform: "translateY(16px)" }}
        >
          <div
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#38BDF8] shrink-0 mt-1 sm:mt-0"
          />
          <p className="text-[#94A3B8] text-sm leading-relaxed">
            LEAGUE Consultancy does not claim to specialise in every industry. The engineering
            capabilities adapt to the problem — not the other way around. If you
            are working on a problem that requires technical engineering, the
            industry is less important than the challenge.
          </p>
        </div>
      </div>
    </section>
  );
}
