import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import CvBankForm from "./CvBankForm";
import { Briefcase, Shield, Zap } from "lucide-react";

/* ── SEO Metadata ──────────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: "CV Bank — Get Noticed by Top Recruiters",
  description:
    "Submit your CV to BUP Career Club's free CV Bank and get discovered by verified recruiters hiring from Bangladesh University of Professionals. One submission. Endless opportunities.",
  keywords: [
    "CV Bank BUP",
    "BUP Career Club CV Bank",
    "Bangladesh University of Professionals jobs",
    "BUP student jobs",
    "submit CV Bangladesh",
    "BUP graduate recruitment",
    "BUP internship",
    "career opportunities BUP",
    "recruiter CV bank Bangladesh",
    "BUP career club",
  ],
  alternates: {
    canonical: "https://bupcareerclub.com/cv-bank",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    title: "CV Bank | BUP Career Club — Get Noticed by Top Recruiters",
    description:
      "Submit your CV once and let verified recruiters find you. Free for all Bangladesh University of Professionals students. Join the BUP Career Club CV Bank today.",
    url: "https://bupcareerclub.com/cv-bank",
    siteName: "BUP Career Club",
    images: [
      {
        url: "/logo.png",
        width: 200,
        height: 167,
        alt: "BUP Career Club CV Bank",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "CV Bank | BUP Career Club",
    description:
      "Submit your CV once and get noticed by top recruiters. Free for every BUP student.",
    images: ["/logo.png"],
  },
};

/* ── JSON-LD Structured Data ───────────────────────────────────────────────── */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://bupcareerclub.com/cv-bank",
      url: "https://bupcareerclub.com/cv-bank",
      name: "CV Bank — BUP Career Club",
      description:
        "A free CV submission platform for Bangladesh University of Professionals students to get discovered by top recruiters.",
      isPartOf: { "@id": "https://bupcareerclub.com" },
      inLanguage: "en-US",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://bupcareerclub.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "CV Bank",
            item: "https://bupcareerclub.com/cv-bank",
          },
        ],
      },
    },
    {
      "@type": "Organization",
      "@id": "https://bupcareerclub.com/#organization",
      name: "BUP Career Club",
      url: "https://bupcareerclub.com",
      logo: {
        "@type": "ImageObject",
        url: "https://bupcareerclub.com/logo.png",
      },
      description:
        "The official career club of Bangladesh University of Professionals, empowering future leaders through industry connections and career development.",
      sameAs: ["https://www.facebook.com/bupcareerclub"],
    },
    {
      "@type": "HowTo",
      name: "How to Submit Your CV to BUP Career Club CV Bank",
      description:
        "Submit your CV to the BUP Career Club CV Bank in three simple steps and get discovered by top recruiters.",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Fill in Your Details",
          text: "Provide your academic background, career interests, and skills. It takes under five minutes.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Upload Your CV",
          text: "Attach your updated CV as a PDF (max 1MB). Make sure it highlights your strongest work.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Get Discovered",
          text: "Your profile is made available to our network of verified recruiters. They reach out when there's a match.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Who can submit to the BUP Career Club CV Bank?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "All current students and recent graduates of Bangladesh University of Professionals (BUP) across all 18 departments can submit their CV.",
          },
        },
        {
          "@type": "Question",
          name: "Is the CV Bank free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Submitting to the BUP Career Club CV Bank is completely free for every BUP student.",
          },
        },
        {
          "@type": "Question",
          name: "Who will see my CV?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Your CV is shared only with verified recruiters who are part of the BUP Career Club partner network — companies and HR teams actively hiring BUP graduates.",
          },
        },
        {
          "@type": "Question",
          name: "What file format is accepted?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Only PDF files are accepted. The maximum file size is 1MB.",
          },
        },
      ],
    },
  ],
};

/* ── Page Content ──────────────────────────────────────────────────────────── */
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

const faqs = [
  {
    q: "Who can submit to Talent Hub?",
    a: "All current students and recent graduates of Bangladesh University of Professionals (BUP) across all departments.",
  },
  {
    q: "Is it free?",
    a: "Yes — submitting to Talent Hub is completely free for every BUP student, always.",
  },
  {
    q: "Who will see my CV?",
    a: "Only verified recruiters in the BUP Career Club partner network — companies and HR teams actively hiring BUP graduates.",
  },
  {
    q: "What file format is accepted?",
    a: "PDF only, with a maximum file size of 1MB.",
  },
];

export default function CvBankPage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-white">
        {/* ── Hero ── */}
        <section
          aria-label="CV Bank introduction"
          className="relative py-24 lg:py-32 bg-gradient-to-br from-[#1877f2] via-[#1877f2]/90 to-[#0b2630] text-white overflow-hidden"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeIn direction="down" duration={0.6}>
              <p className="text-sm font-semibold uppercase tracking-widest text-white/60 mb-4">
                BUP Career Club
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-tight mb-6">
                Talent Hub
              </h1>
            </FadeIn>

            <FadeIn delay={0.15} duration={0.5}>
              <div className="inline-flex items-center justify-center mb-6">
                <span className="block w-20 h-1 rounded-full bg-white/60" />
              </div>
            </FadeIn>

            <FadeIn delay={0.25} duration={0.5}>
              <p className="text-lg sm:text-xl font-medium max-w-2xl mx-auto leading-relaxed text-white/85">
                Submit your CV once and get noticed by the recruiters who
                matter. Completely free for every BUP student.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ── Submission Form ── */}
        <section
          id="submit-form"
          aria-label="CV submission form"
          className="py-16 sm:py-20 lg:py-24 bg-gray-50"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0b2630] mb-6">
                  Submit Your CV
                </h2>
                <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full mb-6" />
                <p className="text-gray-600 text-lg leading-relaxed">
                  Fill in your details. We&apos;ll make your profile available
                  to verified recruiters in our network — for free, always.
                </p>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.1}>
              <CvBankForm />
            </FadeIn>
          </div>
        </section>
 
        {/* ── Why Submit ── */}
        <section
          aria-label="Why use the CV Bank"
          className="py-16 sm:py-20 lg:py-24 bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0b2630] mb-6">
                  Why Talent Hub?
                </h2>
                <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full" />
                <p className="text-gray-600 mt-6 text-lg max-w-2xl mx-auto">
                  Landing an opportunity shouldn&apos;t depend entirely on you
                  finding it. Let recruiters find you instead.
                </p>
              </div>
            </FadeIn>

            <div className="grid md:grid-cols-3 gap-8 items-stretch">
              {benefits.map((b, i) => (
                <FadeIn key={b.title} direction="up" delay={i * 0.1} className="h-full">
                  <article className="h-full bg-gradient-to-br from-[#1877f2] to-[#0b2630] rounded-xl p-8 text-white text-center hover:-translate-y-1 transition-all">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <b.icon className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">{b.title}</h3>
                    <p className="text-white/85 leading-relaxed">{b.body}</p>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── How It Works ── */}
        <section
          aria-label="How the CV Bank works"
          className="py-16 sm:py-20 lg:py-24 bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0b2630] mb-6">
                  How It Works
                </h2>
                <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full" />
              </div>
            </FadeIn>

            <ol className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto list-none">
              {steps.map((step, i) => (
                <FadeIn key={step.number} direction="up" delay={i * 0.12}>
                  <li className="bg-white rounded-xl shadow-lg p-8 hover:-translate-y-1 transition-all border border-gray-100">
                    <p
                      className="text-5xl font-extrabold mb-4"
                      aria-hidden="true"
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
                  </li>
                </FadeIn>
              ))}
            </ol>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section
          aria-label="Frequently asked questions"
          className="py-16 sm:py-20 lg:py-24 bg-gray-50"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0b2630] mb-6">
                  Frequently Asked Questions
                </h2>
                <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full" />
              </div>
            </FadeIn>

            <dl className="space-y-4">
              {faqs.map((faq, i) => (
                <FadeIn key={faq.q} direction="up" delay={i * 0.08}>
                  <div className="bg-white rounded-xl border border-gray-100 shadow-sm px-6 py-5">
                    <dt className="font-bold text-[#0b2630] mb-2">{faq.q}</dt>
                    <dd className="text-gray-600 leading-relaxed text-sm">
                      {faq.a}
                    </dd>
                  </div>
                </FadeIn>
              ))}
            </dl>
          </div>
        </section>

        {/* ── CTA ── */}
        <section
          aria-label="Call to action"
          className="py-16 sm:py-20 bg-gradient-to-br from-[#0b2630] to-[#1877f2]"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Your Next Opportunity Starts Here
            </h2>
            <p className="text-white/80 text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
              Hundreds of companies trust BUP Career Club to connect them with
              the best talent on campus. Don&apos;t miss your chance to get
              noticed.
            </p>
            <a
              href="#submit-form"
              className="inline-block bg-white text-[#1877f2] px-8 py-4 rounded-lg font-bold hover:bg-gray-50 transition-colors duration-300"
            >
              Submit Your CV Now
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
