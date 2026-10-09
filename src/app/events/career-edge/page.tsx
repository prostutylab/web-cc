// import Link from "next/link";
import {
  Calendar,
  BookOpen,
  Target,
  Zap,
  Mountain,
  Code,
  Palette,
  BarChart3,
  Award,
} from "lucide-react";

import { getEvent } from "@/lib/events";

const edge = getEvent("career-edge");

export const metadata = {
  title: `${edge.name} 2025`,
  description:
    "BUP Career Club presents Career Edge 2025, a five-day skill-development experience designed to elevate students' potential through masterclasses, assessments, seminars, and a competitive hackathon.",
};

export default function CareerEdgePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary via-primary/90 to-secondary text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-tight mb-6">
            {edge.name} 2025
          </h1>

          <div className="inline-flex items-center justify-center mb-6">
            <span className="block w-20 h-1 rounded-full bg-white/60"></span>
          </div>

          <p className="text-lg sm:text-xl font-medium max-w-3xl mx-auto leading-relaxed text-white/90">
            Five days to elevate your potential
          </p>
        </div>
        {/* <div className="flex flex-col mt-10 sm:flex-row items-center gap-4 justify-center">
          <Link
            href="/events/career-edge/register"
            className="inline-flex w-auto max-w-max bg-white text-secondary px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors duration-300"
          >
            Register Now <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div> */}
      </section>

      {/* Event Banner */}
      <section className="py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <img
            src="/events/edge-banner.png"
            alt="Career Edge 2025 banner"
            className="w-full h-auto rounded-lg shadow-lg object-cover"
          />
        </div>
      </section>

      {/* About Career Edge */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
              About Career Edge 2025
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8 sm:p-10">
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
                BUP Career Club presents Career Edge 2025, a five-day
                skill-development experience designed to elevate students&apos;
                potential through masterclasses, assessments, seminars, and a
                competitive hackathon.
              </p>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
                Choose your domain either <strong>Data (Excel & SQL)</strong> or{" "}
                <strong>Creative (Canva & CapCut)</strong> to gain hands-on
                experience with expert-led sessions, live exercises, and
                real-world projects.
              </p>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                Participants will apply their learning in a segment-specific
                hackathon, compete for a total prize pool of{" "}
                <strong>BDT 1,20,000</strong>, and take home certificates,
                exclusive gifts, and valuable insights from industry
                professionals. Open to university students nationwide,
                attendance at masterclasses is required for hackathon
                eligibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What It Offers */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
              What It Offers?
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br hover:-translate-y-1 transition-all from-primary to-secondary rounded-xl p-8 text-white text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">
                Targeted Skill Development
              </h3>
              <p className="text-white/90">
                A structured learning experience focused on building proficiency
                in specialized domains through practical engagement.
              </p>
            </div>

            <div className="bg-gradient-to-br from-secondary hover:-translate-y-1 transition-all to-primary rounded-xl p-8 text-white text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">
                Industry-Aligned Tools and Techniques
              </h3>
              <p className="text-white/90">
                Training in relevant platforms and methods currently shaping
                professional standards across sectors.
              </p>
            </div>

            <div className="bg-gradient-to-br hover:-translate-y-1 transition-all from-primary to-secondary rounded-xl p-8 text-white text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">
                Resource-Backed Learning
              </h3>
              <p className="text-white/90">
                Participants gain access to curated materials, expert insights,
                and structured support throughout the program.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skill Development Segments */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
              Skill Development Segments
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Data Segment */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-primary/20 hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-br from-primary to-secondary p-8 text-white">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Data Segment</h3>
                    <p className="text-white/80 text-sm">𝗗𝗮𝘁𝗮 𝗩𝗼𝘆𝗮𝗴𝗲</p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <Code className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary mb-1">
                        Microsoft Excel
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Gain advanced capabilities in data organization,
                        analysis, and visualization.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <BarChart3 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary mb-1">SQL</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Develop expertise in data querying, database
                        structuring, and extracting actionable insights.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Creative Segment */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-secondary/20 hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-br from-secondary to-primary p-8 text-white">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Palette className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Creative Segment</h3>
                    <p className="text-white/80 text-sm">𝗖𝗿𝗲𝗮𝘁𝗶𝘃𝗲 𝗛𝗼𝗿𝗶𝘝𝗼𝗻</p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <Palette className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary mb-1">Canva</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Master visual design, content creation, and impactful
                        storytelling through engaging graphics.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <Code className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary mb-1">CapCut</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Create and edit dynamic, engaging videos with
                        professional effects and polished visual appeal.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-gradient-to-br from-primary via-primary/95 to-secondary">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Prize Pool
            </h2>
            <div className="w-24 h-1 bg-white/30 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Total Prize Pool */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 text-white text-center">
              <Award className="w-12 h-12 mx-auto mb-4 text-white" />
              <p className="text-white/80 text-lg mb-2">Total Prize Pool</p>
              <p className="text-5xl font-black">BDT 1,20,000</p>
            </div>

            {/* Prize Distribution */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 text-white">
              <h3 className="text-xl font-bold mb-6 text-center">
                Prize Distribution Per Section
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-white/10 p-4 rounded-lg">
                  <span className="font-semibold">🥇 Champion</span>
                  <span className="text-2xl font-bold">BDT 30,000</span>
                </div>
                <div className="flex items-center justify-between bg-white/10 p-4 rounded-lg">
                  <span className="font-semibold">🥈 1st Runner-up</span>
                  <span className="text-2xl font-bold">BDT 20,000</span>
                </div>
                <div className="flex items-center justify-between bg-white/10 p-4 rounded-lg">
                  <span className="font-semibold">🥉 2nd Runner-up</span>
                  <span className="text-2xl font-bold">BDT 10,000</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-white/80 text-base leading-relaxed max-w-2xl mx-auto">
              Compete for exciting prizes across both segments. Top performers
              in the Data and Creative hackathons will be recognized and
              rewarded for their exceptional work and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Event Schedule - 5 Days */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
              Event Schedule
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className=" grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Day 1 & 2 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:-translate-y-1 transition-all">
              <div className="bg-gradient-to-br from-primary to-secondary p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <Calendar className="w-8 h-8" />
                  <span className="text-2xl font-bold">Day 1 & 2</span>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  Online Masterclasses & Assessment
                </h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  Experience this year&apos;s online masterclasses, crafted to
                  strengthen foundational skills in data and creative segments.
                  Participants engage in hands-on sessions, learning practical
                  tools and concepts, which can be applied in the online
                  assessment to test and enhance newly gained abilities.
                </p>
              </div>
            </div>

            {/* Day 3 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:-translate-y-1 transition-all">
              <div className="bg-gradient-to-br from-secondary to-primary p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <Calendar className="w-8 h-8" />
                  <span className="text-2xl font-bold">Day 3</span>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  Offline Masterclasses
                </h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  Step into this year&apos;s offline masterclasses and elevate your
                  skills across data and creative tracks. Dive into advanced,
                  hands-on sessions where you&apos;ll master expert techniques and
                  apply them to real-world challenges, boosting your proficiency
                  and unlocking your full potential.
                </p>
              </div>
            </div>

            {/* Day 4 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:-translate-y-1 transition-all">
              <div className="bg-gradient-to-br from-primary to-secondary p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <Calendar className="w-8 h-8" />
                  <span className="text-2xl font-bold">Day 4</span>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  Hackathons and Seminars
                </h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  Engage in this year&apos;s hackathons and seminars, designed to
                  supercharge your skills in both data and creative tracks.
                  Participants tackle real-world challenges under time pressure
                  in competitive hackathons, while seminars with industry
                  leaders provide valuable insights, emerging trends, and
                  practical knowledge to elevate your expertise and impact.
                </p>
              </div>
            </div>

            {/* Day 5 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:-translate-y-1 transition-all">
              <div className="bg-gradient-to-br from-primary to-secondary p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <Award className="w-8 h-8" />
                  <span className="text-2xl font-bold">Day 4</span>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  Prize Giving & Closing Ceremony
                </h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  Wrap up this year&apos;s experience at the prize giving and closing
                  ceremony, honoring top participants for their remarkable
                  achievements. Connect with peers and industry guests while
                  celebrating skill, creativity, and innovation in a memorable
                  finale that recognizes dedication and excellence.
                </p>
              </div>
            </div>
          
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-full font-bold">
              <Mountain className="w-5 h-5 mr-2" />
              #BeyondTheEdge
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-secondary to-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready To Go Beyond The Edge?
          </h2>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            Join Career Edge 2025 and embark on your five-day journey to
            professional excellence. Master industry-relevant skills, compete in
            exciting challenges, and win amazing prizes.
          </p>
          {/* <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/events/career-edge/register"
              className="bg-white text-secondary px-8 w-fit py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors duration-300 inline-flex items-center justify-center"
            >
              Register Now <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div> */}
        </div>
      </section>
    </div>
  );
}
