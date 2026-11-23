"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Code, Eye, Settings, Wifi, Wrench, Database, Layers, Printer, type LucideIcon } from "lucide-react";
import type { Capability } from "@/data/capabilities";
import SolutionModal from "./SolutionModal";

const ICON_MAP: Record<string, LucideIcon> = {
  cpu: Cpu,
  code: Code,
  eye: Eye,
  settings: Settings,
  wifi: Wifi,
  wrench: Wrench,
  printer: Printer,
  database: Database,
  layers: Layers,
};

function CapabilityCard({
  capability,
  index,
  onSelect,
}: {
  capability: Capability;
  index: number;
  onSelect: (cap: Capability) => void;
}) {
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

  const Icon = ICON_MAP[capability.icon];

  return (
    <div
      ref={cardRef}
      onClick={() => onSelect(capability)}
      className="card-dark p-6 sm:p-7 group cursor-pointer flex flex-col hover:border-sky-500/30 transition-all duration-300 relative"
      style={{ opacity: 0, transform: "translateY(24px)" }}
    >
      {/* Number + Icon Row */}
      <div className="flex items-start justify-between mb-5">
        <span className="number-tag font-mono text-[0.75rem] font-700 tracking-widest text-[#38BDF8]">
          [ {capability.number} ]
        </span>
        {Icon && (
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#080B11] border border-white/[0.07] group-hover:border-sky-500/40 group-hover:bg-sky-500/10 transition-all duration-300">
            <Icon
              size={18}
              className="text-[#94A3B8] group-hover:text-[#38BDF8] transition-colors duration-300"
              aria-hidden="true"
            />
          </div>
        )}
      </div>

      {/* Accent line */}
      <div className="accent-line mb-4" aria-hidden="true" />

      {/* Title */}
      <h3 className="text-white font-700 text-[1.125rem] leading-snug mb-3 tracking-[-0.01em] group-hover:text-[#38BDF8] transition-colors duration-200">
        {capability.title}
      </h3>

      {/* Description */}
      <p className="text-body-md text-[0.875rem] leading-relaxed mb-6 text-[#94A3B8]">
        {capability.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6 mt-auto">
        {capability.tags.map((tag) => (
          <span key={tag} className="tag-pill text-[0.725rem]">
            {tag}
          </span>
        ))}
      </div>

      {/* Action button */}
      <div className="pt-3 border-t border-white/[0.04]">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(capability);
          }}
          className="flex items-center gap-2 text-[0.8125rem] font-600 text-[#94A3B8] group-hover:text-[#38BDF8] transition-colors duration-200"
        >
          Explore service
          <ArrowRight
            size={13}
            className="group-hover:translate-x-1.5 transition-transform duration-200"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}

interface CapabilityGridProps {
  capabilities: Capability[];
}

export default function CapabilityGrid({ capabilities }: CapabilityGridProps) {
  const [selectedCapability, setSelectedCapability] = useState<Capability | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headerRef.current;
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
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-dark section-spacing scroll-mt-20 relative border-t border-white/[0.06]"
    >
      {/* Anchor for backward compatibility with solutions links */}
      <span id="solutions" className="absolute -top-24 pointer-events-none" aria-hidden="true" />

      <div className="container-xl">
        {/* Header */}
        <div
          ref={headerRef}
          className="mb-14 max-w-3xl"
          style={{ opacity: 0, transform: "translateY(20px)" }}
        >
          <p className="text-eyebrow mb-3.5">Engineering Services</p>
          <h2
            id="services-heading"
            className="text-display-md text-white mb-4"
          >
            OUR SERVICES
          </h2>
          <p className="text-body-lg">
            From intelligent software and artificial intelligence to computer vision, robotics, IoT and 3D printing — LEAGUE Consultancy combines engineering disciplines to turn complex business challenges into production-ready solutions.
          </p>
        </div>

        {/* Grid: 3x3 layout on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, i) => (
            <CapabilityCard
              key={cap.id}
              capability={cap}
              index={i}
              onSelect={(item) => setSelectedCapability(item)}
            />
          ))}
        </div>

        {/* Cross-discipline note */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl border border-sky-500/20 bg-sky-500/[0.03]">
          <div className="flex flex-col sm:flex-row gap-5 sm:items-center">
            <div className="flex-1">
              <p className="text-white font-700 text-sm mb-1.5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                Cross-Disciplinary by Design
              </p>
              <p className="text-[#94A3B8] text-sm leading-relaxed">
                These services are not isolated silos. LEAGUE Consultancy assembles
                the exact cross-functional team and disciplines required for the complete
                solution — AI + Vision + Hardware + 3D Prototyping + Software in a single
                integrated engagement.
              </p>
            </div>
            <Link
              href="#contact"
              className="btn-primary shrink-0 text-sm"
              id="capability-grid-cta"
            >
              Discuss Your Project
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Solution Detail Modal */}
      <SolutionModal
        capability={selectedCapability}
        onClose={() => setSelectedCapability(null)}
      />
    </section>
  );
}
