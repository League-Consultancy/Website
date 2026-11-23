"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";

const HeroVisualization = dynamic(() => import("./HeroVisualization"), {
  ssr: false,
  loading: () => <div className="w-full h-full" />,
});

export default function Hero() {
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = [eyebrowRef.current, h1Ref.current, subRef.current, ctaRef.current];
    elements.forEach((el, i) => {
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
      setTimeout(() => {
        if (!el) return;
        el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 200 + i * 150);
    });
  }, []);

  return (
    <section
      id="hero"
      aria-label="LEAGUE Consultancy — Product Engineering"
      className="relative min-h-screen flex flex-col justify-center section-dark overflow-hidden"
    >
      {/* Radial gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hero-gradient pointer-events-none"
      />

      {/* Bottom gradient fade */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#080B11] to-transparent pointer-events-none"
      />

      <div className="container-xl relative z-10 pt-[88px] pb-12 lg:pb-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center min-h-[calc(100vh-88px)] py-6 lg:py-0">
          {/* Left: Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Eyebrow */}
            <div ref={eyebrowRef} className="mb-5 lg:mb-6" style={{ opacity: 0 }}>
              <p className="text-eyebrow">
                LEAGUE CONSULTANCY&nbsp;&nbsp;·&nbsp;&nbsp;AI&nbsp;&nbsp;·&nbsp;&nbsp;SOFTWARE&nbsp;&nbsp;·&nbsp;&nbsp;ROBOTICS&nbsp;&nbsp;·&nbsp;&nbsp;ENGINEERING
              </p>
            </div>

            {/* Headline */}
            <h1
              ref={h1Ref}
              className="text-display-xl text-white mb-5 lg:mb-6"
              style={{ opacity: 0 }}
            >
              HAVE A PROBLEM?<br />
              <span className="text-[#38BDF8]">LET&apos;S ENGINEER</span><br />
              THE SOLUTION.
            </h1>

            {/* Sub */}
            <p
              ref={subRef}
              className="text-body-lg mb-7 lg:mb-8 max-w-[580px]"
              style={{ opacity: 0 }}
            >
              LEAGUE Consultancy turns ideas and complex business challenges into
              practical technology solutions — from software and AI to computer
              vision, robotics, automation, IoT and mechanical engineering.
            </p>

            {/* CTAs */}
            <div
              ref={ctaRef}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center w-full sm:w-auto"
              style={{ opacity: 0 }}
            >
              <Link
                href="#contact"
                className="btn-primary justify-center text-center w-full sm:w-auto"
                id="hero-cta-primary"
              >
                Have a Problem? Let&apos;s Talk.
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="#projects"
                className="btn-secondary justify-center text-center w-full sm:w-auto"
                id="hero-cta-secondary"
              >
                Explore Our Work
              </Link>
            </div>

            {/* Bottom badges */}
            <div className="mt-8 lg:mt-10 flex flex-wrap gap-1.5 sm:gap-2 items-center">
              {["AI", "Computer Vision", "Robotics", "IoT", "3D Printing", "Mechanical Engineering", "Software"].map((tag) => (
                <span key={tag} className="tag-pill text-[0.7rem] sm:text-xs">{tag}</span>
              ))}
            </div>
          </div>

          {/* Right: Visualization */}
          <div className="lg:col-span-5 relative flex items-center justify-center h-[260px] sm:h-[360px] lg:h-[580px] xl:h-[620px]">
            <HeroVisualization />
          </div>
        </div>
      </div>
    </section>
  );
}
