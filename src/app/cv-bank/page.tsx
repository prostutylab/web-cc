import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import CvBankForm from "./CvBankForm";
import { Briefcase, Shield, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "CV Bank | BUP Career Club",
  description:
    "Submit your CV to BUP Career Club's CV Bank and get noticed by top recruiters. Open to all students of Bangladesh University of Professionals.",
};

const benefits = [
  {
    icon: Briefcase,
    title: "Get Noticed by Recruiters",
    body: "Top companies and HR teams actively browse our CV Bank when hiring BUP graduates and interns. One submission puts you in front of all of them.",
  },
  {
    icon: Zap,
    title: "Submit Once, Get Found Always",
    body: "No need to apply repeatedly. Submit once and stay discoverable. Opportunities reach out to you, not the other way around.",
  },
  {
    icon: Shield,
    title: "Safe & Verified Network",
    body: "Your CV is stored securely and shared only with recruiters who are part of our verified partner network.",
  },
];

const steps = [
  {
    number: "01",
    title: "Fill in Your Details",
    body: "Provide your academic background, career interests, and skills. It takes under five minutes.",
  },
  {
    number: "02",
    title: "Upload Your CV",
    body: "Attach your updated CV as a PDF (max 1MB). Make sure it highlights your strongest work.",
  },
  {
    number: "03",
    title: "Get Discovered",
    body: "Your profile is made available to our network of verified recruiters. They reach out when there's a match.",
  },
];

export default function CvBankPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ── Hero ── */}
      <section className="relative py-24 lg:py-32 bg-gradient-to-br from-[#1877f2] via-[#1877f2]/90 to-[#0b2630] text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn direction="down" duration={0.6}>
            <p className="text-sm font-semibold uppercase tracking-widest text-white/60 mb-4">
              BUP Career Club
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-tight mb-6">
              CV Bank
            </h1>
          </FadeIn>

          <FadeIn delay={0.15} duration={0.5}>
            <div className="inline-flex items-center justify-center mb-6">
              <span className="block w-20 h-1 rounded-full bg-white/60" />
            </div>
          </FadeIn>

          <FadeIn delay={0.25} duration={0.5}>
            <p className="text-lg sm:text-xl font-medium max-w-2xl mx-auto leading-relaxed text-white/85">
              Submit your CV once and get noticed by the recruiters who matter.
              Completely free for every BUP student.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Submission Form ── */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0b2630] mb-6">
                Submit Your CV
              </h2>
              <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full mb-6" />
              <p className="text-gray-600 text-lg leading-relaxed">
                Fill in your details. We&apos;ll make your profile available to
                verified recruiters in our network — for free, always.
              </p>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <CvBankForm />
          </FadeIn>
        </div>
      </section>

      {/* ── Why Submit ── */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0b2630] mb-6">
                Why the CV Bank?
              </h2>
              <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full" />
              <p className="text-gray-600 mt-6 text-lg max-w-2xl mx-auto">
                Landing an opportunity shouldn&apos;t depend entirely on you
                finding it. Let recruiters find you instead.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <FadeIn key={b.title} direction="up" delay={i * 0.1}>
                <div className="bg-gradient-to-br from-[#1877f2] to-[#0b2630] rounded-xl p-8 text-white text-center hover:-translate-y-1 transition-all">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <b.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{b.title}</h3>
                  <p className="text-white/85 leading-relaxed">{b.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0b2630] mb-6">
                How It Works
              </h2>
              <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full" />
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step, i) => (
              <FadeIn key={step.number} direction="up" delay={i * 0.12}>
                <div className="bg-white rounded-xl shadow-lg p-8 hover:-translate-y-1 transition-all">
                  <p
                    className="text-5xl font-extrabold mb-4"
                    style={{
                      background:
                        "linear-gradient(to right, #6aa5ff, #3a77ff, #56b0ff)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {step.number}
                  </p>
                  <h3 className="text-xl font-bold text-[#0b2630] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{step.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA footer ── */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0b2630] to-[#1877f2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Your Next Opportunity Starts Here
          </h2>
          <p className="text-white/80 text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
            Hundreds of companies trust BUP Career Club to connect them with the
            best talent on campus. Don&apos;t miss your chance to get noticed.
          </p>
          <a
            href="#submit-form"
            className="inline-block bg-white text-[#1877f2] px-8 py-4 rounded-lg font-bold hover:bg-gray-50 transition-colors duration-300"
          >
            Submit Your CV Now
          </a>
        </div>
      </section>
    </div>
  );
}
