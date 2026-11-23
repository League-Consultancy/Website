import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for LEAGUE Consultancy. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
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
                Privacy Policy
              </h1>
              <p className="text-sm text-[#64748B]">
                Last updated: June 17, 2026
              </p>
            </div>

            {/* Intro Callout */}
            <div className="p-5 rounded-xl border border-sky-500/20 bg-sky-500/[0.04] mb-10 text-sm sm:text-base text-[#F8FAFC] leading-relaxed">
              At <strong className="text-white">League Consultancy</strong>, we value your privacy and are committed to protecting your personal data. This Privacy Policy outlines how we collect, use, and safeguard your information when you visit our website or interact with our services.
            </div>

            {/* Content Sections */}
            <div className="space-y-8 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              <section>
                <h2 className="text-lg sm:text-xl font-700 text-white mb-3 flex items-center gap-2.5">
                  <span className="number-tag font-mono text-[#38BDF8]">[ 01 ]</span>
                  Information We Collect
                </h2>
                <div className="space-y-3 pl-8 sm:pl-9">
                  <p>
                    We may collect personal information that you voluntarily provide to us, such as your name, email address, phone number, and company name when you fill out our contact form or query our services.
                  </p>
                  <p>
                    We also collect non-personal data automatically through analytics tools (such as Google Analytics), including IP addresses, browser types, operating systems, and page viewing activities, to optimize website performance and user experience.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg sm:text-xl font-700 text-white mb-3 flex items-center gap-2.5">
                  <span className="number-tag font-mono text-[#38BDF8]">[ 02 ]</span>
                  How We Use Your Information
                </h2>
                <div className="space-y-3 pl-8 sm:pl-9">
                  <p>We use the collected information for the following purposes:</p>
                  <ul className="list-disc list-inside space-y-2 marker:text-[#38BDF8]">
                    <li>To respond to your inquiries and offer consultation services.</li>
                    <li>To analyze site usage and improve our content, layout, and functionality.</li>
                    <li>To send periodic newsletters, updates, or marketing materials (from which you can opt out at any time).</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-lg sm:text-xl font-700 text-white mb-3 flex items-center gap-2.5">
                  <span className="number-tag font-mono text-[#38BDF8]">[ 03 ]</span>
                  Cookies and Tracking Technologies
                </h2>
                <div className="space-y-3 pl-8 sm:pl-9">
                  <p>
                    Our website uses cookies and similar tracking technologies to enhance user navigation and gather analytical information. You can manage cookie settings directly in your browser, though disabling them may impact certain features of our site.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg sm:text-xl font-700 text-white mb-3 flex items-center gap-2.5">
                  <span className="number-tag font-mono text-[#38BDF8]">[ 04 ]</span>
                  Data Sharing and Protection
                </h2>
                <div className="space-y-3 pl-8 sm:pl-9">
                  <p>
                    We do not sell, trade, or lease your personal information to third parties. We implement appropriate technical security measures to maintain the safety of your personal data and prevent unauthorized access or disclosure.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg sm:text-xl font-700 text-white mb-3 flex items-center gap-2.5">
                  <span className="number-tag font-mono text-[#38BDF8]">[ 05 ]</span>
                  Third-Party Links
                </h2>
                <div className="space-y-3 pl-8 sm:pl-9">
                  <p>
                    Our website may contain links to external sites (such as LinkedIn). We are not responsible for the privacy practices or content of these third-party platforms.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg sm:text-xl font-700 text-white mb-3 flex items-center gap-2.5">
                  <span className="number-tag font-mono text-[#38BDF8]">[ 06 ]</span>
                  Your Rights
                </h2>
                <div className="space-y-3 pl-8 sm:pl-9">
                  <p>
                    Depending on your location, you have the right to request access to, correction of, or deletion of the personal data we hold about you. For any inquiries regarding your data, please contact us at{" "}
                    <a
                      href="mailto:info@leagueconsultancy.com"
                      className="text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 font-600"
                    >
                      <Mail size={14} className="inline shrink-0" aria-hidden="true" />
                      info@leagueconsultancy.com
                    </a>.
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

