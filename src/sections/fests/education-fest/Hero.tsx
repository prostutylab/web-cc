import FadeIn from "@/components/FadeIn";

export default function HeroSection() {

  return (
    <section className="min-h-screen">
      {/* Hero Image Section */}
      <div className="relative h-[40vh] md:h-[65vh] lg:h-[85vh]">
        <img
          src="https://ik.imagekit.io/byifopar1n/utilities/suit.png?updatedAt=1749867412310"
          alt="BUP Career & Education Fest 2026"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/80" />

        {/* Animated badge */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2">
          <span className="inline-block bg-primary/90 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-full tracking-widest uppercase animate-pulse">
            9th Edition · May 17–21, 2026
          </span>
        </div>

        {/* Main Heading */}
        <div className="absolute bottom-10 left-0 right-0 px-4 sm:px-8">
          <div className="max-w-[1280px] mx-auto flex items-end gap-6">
            <div className="flex-shrink-0 hidden sm:block">
              <img
                src="https://ik.imagekit.io/byifopar1n/utilities/logo.png?updatedAt=1749867209508"
                alt="BUP Career Club Logo"
                className="w-20 h-20 lg:w-32 lg:h-32 xl:w-40 xl:h-40"
              />
            </div>
            <div>
              {/* City Bank "Presents" line with logo */}
              <div className="flex items-center gap-2 mb-2">
                <img
                  src="/affiliations/signature/city-bank.svg"
                  alt="City Bank PLC"
                  className="h-5 sm:h-7 lg:h-8 object-contain"
                />
                <span className="text-blue-300 text-sm sm:text-base lg:text-lg font-medium">
                  Presents
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight font-heading">
                BUP CAREER &amp;
                <br />
                EDUCATION FEST{" "}
                <span className="text-blue-400">2026</span>
              </h1>

              {/* Trust Bank + BMTF "Powered by" line with logos */}
              <div className="flex items-center gap-2 sm:gap-3 mt-3 flex-wrap">
                <span className="text-subtle text-xs sm:text-sm">Powered by</span>
                <img
                  src="/affiliations/signature/trust-bank.png"
                  alt="Trust Bank PLC"
                  className="h-5 sm:h-6 lg:h-7 object-contain"
                />
                <span className="text-gray-500 text-xs">·</span>
                <span className="text-subtle text-xs sm:text-sm">Co-Powered by</span>
                <img
                  src="/affiliations/signature/bmtf.png"
                  alt="BMTF"
                  className="h-5 sm:h-6 lg:h-7 object-contain "
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dark content section */}
      <div className="relative" style={{ backgroundColor: "#020C2B" }}>
        {/* Decorative top border */}
        <div className="h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-16 lg:py-20">
          {/* Description */}
          <FadeIn direction="up" className="mb-16 lg:mb-20 max-w-4xl">
            <span className="section-label section-label-light mb-4 block">About the Fest</span>
            <p className="text-gray-300 text-sm lg:text-lg leading-relaxed mb-5">
              BUP Career Club proudly unveils the{" "}
              <strong className="text-white">9th edition</strong> of its flagship
              event, <strong className="text-blue-400">BUP Career &amp; Education Fest 2026</strong>.
              Designed as a dynamic meeting ground for ambition and opportunity,
              the fest aims to equip students with real-world insights, valuable
              connections, and clear pathways to professional growth.
            </p>
            <p className="text-gray-300 text-sm lg:text-lg leading-relaxed">
              Scheduled to take place from{" "}
              <strong className="text-white">17th to 21st May 2026</strong>, the
              fest will bring together a diverse talent pool of{" "}
              <strong className="text-blue-400">2000+ students and graduates</strong>,
              alongside{" "}
              <strong className="text-blue-400">40+ leading corporate and multinational organizations</strong>.
              It will foster a professional environment where engagement, career
              exploration, and tangible opportunities converge seamlessly.
            </p>
          </FadeIn>

          {/* What You Can Expect */}
          <div>
            <FadeIn direction="right" delay={0.05}>
              <div className="flex items-center gap-4 mb-12">
                <div className="flex-grow h-1 bg-white" />
                <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white font-heading whitespace-nowrap">
                  WHAT YOU CAN EXPECT?
                </h2>
              </div>
            </FadeIn>

            {/* Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 my-12">
              {[
                { value: "40+", label: "Companies" },
                { value: "2000+", label: "Participants" },
                { value: "3", label: "Days" },
                { value: "5+", label: "Seminars & Sessions" },
              ].map((stat, i) => (
                <FadeIn key={i} direction="up" delay={0.1 + i * 0.08}>
                  <div className="text-center">
                    <div className="text-4xl lg:text-6xl xl:text-7xl font-bold text-white mb-2 font-heading">
                      {stat.value}
                    </div>
                    <div className="text-blue-400 text-lg lg:text-2xl font-medium">
                      {stat.label}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* Day Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
              {[
                {
                  day: "Day 1",
                  date: "May 17, Sunday",
                  title: "Inauguration & Seminars",
                  desc: "The opening day sets the tone with insightful seminars led by industry experts, organizational booth activations, and the official launch of CV submissions.",
                },
                {
                  day: "Day 2",
                  date: "May 18, Monday",
                  title: "Deep Dive Sessions",
                  desc: "Specialized seminars and interactive presentations by professionals from diverse industries focusing on practical knowledge, career strategy, and sector-specific trends.",
                },
                {
                  day: "Day 3",
                  date: "May 21, Thursday",
                  title: "Closing Ceremony",
                  desc: "A formal ceremony celebrating participation and collaboration, with crest presentations recognizing partner organizations and stakeholders.",
                },
              ].map((card, i) => (
                <FadeIn key={i} direction="up" delay={0.1 + i * 0.1}>
                  <div className="card-glass p-6 rounded-2xl border border-blue-500/20 hover:border-blue-400/50 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                        {card.day}
                      </span>
                      <span className="text-blue-300 text-sm">{card.date}</span>
                    </div>
                    <h3 className="text-white font-bold text-lg mb-3 font-heading">
                      {card.title}
                    </h3>
                    <p className="text-subtle text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
