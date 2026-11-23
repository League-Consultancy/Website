import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for LEAGUE Consultancy. Review the terms governing the use of our website and services.",
};

export default function TermsOfServicePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-28 pb-20 section-dark">
        <div className="container-xl">
          {/* Back Navigation */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-[#94A3B8] hover:text-[#38BDF8] transition-colors font-500"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Home
            </Link>
          </div>

          {/* Document Container */}
          <article className="max-w-4xl mx-auto bg-[#0E131D] border border-white/[0.07] rounded-2xl p-6 sm:p-12 shadow-2xl">
            {/* Header */}
            <div className="border-b border-white/[0.07] pb-8 mb-8">
              <div className="flex items-center gap-2 mb-3">
                <span className="tag-pill-accent text-xs">LEGAL & COMPLIANCE</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-800 text-white tracking-[-0.02em] mb-3">
                Terms of Service
              </h1>
              <p className="text-sm text-[#64748B]">
                Last updated: June 17, 2026
              </p>
            </div>

            {/* Intro Callout */}
            <div className="p-5 rounded-xl border border-sky-500/20 bg-sky-500/[0.04] mb-10 text-sm sm:text-base text-[#F8FAFC] leading-relaxed">
              Welcome to <strong className="text-white">League Consultancy</strong>. By accessing and using our website, you agree to comply with and be bound by the following Terms of Service. Please review these terms carefully.
            </div>

            {/* Content Sections */}
            <div className="space-y-8 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              <section>
                <h2 className="text-lg sm:text-xl font-700 text-white mb-3 flex items-center gap-2.5">
                  <span className="number-tag font-mono text-[#38BDF8]">[ 01 ]</span>
                  Acceptance of Terms
                </h2>
                <div className="space-y-3 pl-8 sm:pl-9">
                  <p>
                    By accessing, browsing, or using this website, you acknowledge that you have read, understood, and agreed to be bound by these terms. If you do not agree, please do not use this website.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg sm:text-xl font-700 text-white mb-3 flex items-center gap-2.5">
                  <span className="number-tag font-mono text-[#38BDF8]">[ 02 ]</span>
                  Intellectual Property Rights
                </h2>
                <div className="space-y-3 pl-8 sm:pl-9">
                  <p>
                    All content, designs, logos, graphics, text, and other materials on this website are the intellectual property of League Consultancy, unless otherwise indicated, and are protected by applicable copyright, trademark, and other proprietary laws.
                  </p>
                  <p>
                    You may view, download, and print pages for personal, non-commercial use only. Any redistribution, reproduction, or commercial exploitation of any part of this site is strictly prohibited without our prior written consent.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg sm:text-xl font-700 text-white mb-3 flex items-center gap-2.5">
                  <span className="number-tag font-mono text-[#38BDF8]">[ 03 ]</span>
                  Disclaimer of Warranties
                </h2>
                <div className="space-y-3 pl-8 sm:pl-9">
                  <p>
                    The information on this website is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. League Consultancy makes no warranties, express or implied, regarding the accuracy, completeness, reliability, or timeliness of the content provided.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg sm:text-xl font-700 text-white mb-3 flex items-center gap-2.5">
                  <span className="number-tag font-mono text-[#38BDF8]">[ 04 ]</span>
                  Limitation of Liability
                </h2>
                <div className="space-y-3 pl-8 sm:pl-9">
                  <p>
                    In no event shall League Consultancy or its affiliates be liable for any direct, indirect, incidental, special, or consequential damages arising out of the use of or inability to use this website, even if advised of the possibility of such damages.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg sm:text-xl font-700 text-white mb-3 flex items-center gap-2.5">
                  <span className="number-tag font-mono text-[#38BDF8]">[ 05 ]</span>
                  User Conduct
                </h2>
                <div className="space-y-3 pl-8 sm:pl-9">
                  <p>
                    You agree not to use the website in any way that causes, or may cause, damage to the website or impairment of its availability or accessibility, or in any way which is unlawful, illegal, fraudulent, or harmful.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg sm:text-xl font-700 text-white mb-3 flex items-center gap-2.5">
                  <span className="number-tag font-mono text-[#38BDF8]">[ 06 ]</span>
                  Modification of Terms
                </h2>
                <div className="space-y-3 pl-8 sm:pl-9">
                  <p>
                    We reserve the right to modify these Terms of Service at any time without prior notice. Your continued use of the website following any changes constitutes your acceptance of the new terms.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg sm:text-xl font-700 text-white mb-3 flex items-center gap-2.5">
                  <span className="number-tag font-mono text-[#38BDF8]">[ 07 ]</span>
                  Governing Law
                </h2>
                <div className="space-y-3 pl-8 sm:pl-9">
                  <p>
                    These terms and conditions are governed by and construed in accordance with the laws of India, and any disputes relating to these terms shall be subject to the exclusive jurisdiction of the courts in Ahmedabad, Gujarat.
                  </p>
                </div>
              </section>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}

