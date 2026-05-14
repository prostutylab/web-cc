import Link from "next/link";
import { FileText, ArrowRight, Users, Building2 } from "lucide-react";
import FadeIn from "@/components/FadeIn";

export default function TalentHubSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Section label */}
        <span className="section-label mb-4 block">Opportunity Hub</span>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <FadeIn direction="left">
          <div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-heading font-heading leading-tight mb-6">
              TALENT <span className="text-primary">HUB</span>
            </h2>
            <p className="text-body text-base lg:text-lg leading-relaxed mb-6">
              BUP Career &amp; Education Fest 2026 is your gateway to 40+ corporate
              and multinational organizations — all in one place. Submit your CV
              directly to participating companies and get discovered by top
              recruiters from across Bangladesh&apos;s leading industries.
            </p>
            <p className="text-muted text-sm lg:text-base leading-relaxed mb-8">
              Our Talent Hub connects ambitious students and fresh graduates with
              organizations actively looking for talent. Your profile stays
              accessible to recruiters throughout the fest — making every moment
              count.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                {
                  icon: FileText,
                  title: "Submit Your CV",
                  desc: "One submission, discovered by 40+ companies",
                },
                {
                  icon: Building2,
                  title: "40+ Organizations",
                  desc: "Top corporate & multinational employers",
                },
                {
                  icon: Users,
                  title: "2000+ Candidates",
                  desc: "Join a powerful talent network",
                },
                {
                  icon: ArrowRight,
                  title: "Instant Access",
                  desc: "Recruiters can view your profile live",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 hover:border-primary/30 hover:shadow-md transition-all duration-300"
                >
                  <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-heading text-sm">{item.title}</p>
                    <p className="text-muted text-xs mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center lg:justify-start">
              <Link
                href="/cv-bank"
                className="inline-flex items-center gap-3 btn-primary text-lg px-8 group"
              >
                Visit the Talent Hub
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
          </FadeIn>

          {/* Right: Visual Card */}
          <FadeIn direction="right" delay={0.1}>
          <div className="relative">
            <div
              className="rounded-2xl p-8 lg:p-10 text-white relative overflow-hidden"
              style={{ backgroundColor: "#020C2B" }}
            >
              {/* Background decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full translate-y-1/2 -translate-x-1/2" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-blue-600/30 rounded-xl">
                    <FileText className="w-7 h-7 text-blue-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl font-heading">Talent Hub</h3>
                    <p className="text-blue-300 text-sm">BUP Career Club</p>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {[
                    "Upload your CV once",
                    "Get visible to all participating companies",
                    "No need to visit each booth individually",
                    "Recruiters can shortlist you directly",
                  ].map((point, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-blue-600/40 flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-blue-400" />
                      </div>
                      <span className="text-gray-300 text-sm">{point}</span>
                    </div>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                  {[
                    { value: "40+", label: "Companies" },
                    { value: "2000+", label: "Students" },
                    { value: "100+", label: "Recruiters" },
                  ].map((s, i) => (
                    <div key={i} className="text-center">
                      <div className="text-2xl font-bold text-white font-heading">
                        {s.value}
                      </div>
                      <div className="text-blue-300 text-xs">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-primary text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
              Submit Your CV
            </div>
          </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
