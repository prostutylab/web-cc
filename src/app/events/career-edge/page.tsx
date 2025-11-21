import Link from "next/link";
import {
  Calendar,
  BookOpen,
  Target,
  ArrowRight,
  Zap,
  Mountain,
  Code,
  Palette,
  BarChart3,
  Globe,
} from "lucide-react";

export const metadata = {
  title: "Career Edge",
  description:
    "Career Edge is a three-day skill development initiative by BUP Career Club, designed to strengthen practical capabilities in high-demand fields. The program offers focused training through expert-led sessions and concludes with a case-based hackathon, allowing participants to apply their learning in a structured, competitive setting.",
};

export default function CareerEdgePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-[#1877f2] via-[#1877f2]/90 to-[#0b2630] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-tight mb-6">
            Career Edge
          </h1>

          <div className="inline-flex items-center justify-center mb-6">
            <span className="block w-20 h-1 rounded-full bg-white/60"></span>
          </div>

          <p className="text-lg sm:text-xl font-medium max-w-3xl mx-auto leading-relaxed text-white/90">
            Master skills and start your journey to the top
          </p>
        </div>
        <div className="flex flex-col mt-10 sm:flex-row items-center gap-4 justify-center">
          <Link
            href="/events/career-edge/register"
            className="inline-flex w-auto max-w-max bg-white text-[#0b2630] px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors duration-300"
          >
            Register Now <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>

      {/* About Career Edge */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0b2630] mb-6">
              About Career Edge
            </h2>
            <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 xl:gap-12 items-center lg:items-stretch my-20">
              {/* Image Container */}
              <div className="w-full lg:w-1/2 hover:-translate-y-1 transition-all flex-shrink-0">
                <img
                  src="https://ik.imagekit.io/byifopar1n/utilities/careeredge.png?updatedAt=1749861413800"
                  alt="BOARD-IN recruitment event illustration"
                  className="w-full h-auto rounded-lg shadow-md object-cover lg:h-full"
                />
              </div>

              {/* Content Container */}
              <div className="w-full lg:w-1/2 hover:-translate-y-1 transition-all bg-white rounded-xl shadow-lg p-6 sm:p-8 lg:p-10 xl:p-12 flex flex-col justify-center">
                <div className="space-y-6">
                  <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                    Career Edge is a three-day skill development initiative by
                    BUP Career Club, designed to strengthen practical
                    capabilities in high-demand fields. The program offers
                    focused training through expert-led sessions and concludes
                    with a case-based hackathon, allowing participants to apply
                    their learning in a structured, competitive setting.
                  </p>
                </div>
              </div>
            </div>

            {/* Event Breakdown */}
            <div className="text-center mb-12">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0b2630] mb-2">
                What it offers?
              </h3>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-gradient-to-br hover:-translate-y-1 transition-all from-[#1877f2] to-[#0b2630] rounded-xl p-8 text-white text-center">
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

            <div className="bg-gradient-to-br from-[#0b2630] hover:-translate-y-1 transition-all to-[#1877f2] rounded-xl p-8 text-white text-center">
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

            <div className="bg-gradient-to-br hover:-translate-y-1 transition-all from-[#1877f2] to-[#0b2630] rounded-xl p-8 text-white text-center">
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

          {/* Is it just a training program? */}
          <div className="bg-gray-50 rounded-2xl p-8 lg:p-12 text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0b2630] mb-6">
              Beyond Training
            </h3>
            <div className="max-w-3xl mx-auto">
              <p className="text-gray-700 text-lg mb-8">
                The final phase of Career Edge is the Skill Elevate Hackathon,
                where participants apply the knowledge and skills acquired
                throughout the event to address real-world challenges in a timed
                competition that evaluates their problem-solving capabilities
                and technical proficiency.
              </p>
              <div className="bg-gradient-to-r from-[#1877f2] to-[#0b2630] text-white rounded-xl p-8 mb-6">
                <h4 className="text-3xl font-bold mb-2">HACKATHON</h4>
                <p className="text-xl">
                  SKILL ELEVATE HACKATHON WITH EXITING PRIZES
                </p>
              </div>
              <div className="inline-flex items-center bg-secondary text-white px-6 py-3 rounded-full font-bold">
                <Mountain className="w-5 h-5 mr-2" />
                #PATHTOTHEPEAK
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skill Development Segments */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0b2630] mb-6">
              Skill Development Segments
            </h2>
            <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Data Segment */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-br from-[#1877f2] to-[#0b2630] p-8 text-white">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mr-6">
                    <BarChart3 className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Data Segment</h3>
                    <p className="text-white/80">Crack the Numbers</p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-[#1877f2]/10 rounded-lg flex items-center justify-center mr-4">
                      <Code className="w-6 h-6 text-[#1877f2]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0b2630]">
                        Microsoft Excel
                      </h4>
                      <p className="text-gray-600 text-sm">
                        Gain advanced capabilities in data organization,
                        analysis, and visualization.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-[#1877f2]/10 rounded-lg flex items-center justify-center mr-4">
                      <BarChart3 className="w-6 h-6 text-[#1877f2]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0b2630]">
                        Microsoft Power BI
                      </h4>
                      <p className="text-gray-600 text-sm">
                        Learn to design interactive dashboards and derive
                        actionable insights from complex datasets.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Creative Segment */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-br from-[#0b2630] to-[#1877f2] p-8 text-white">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mr-6">
                    <Palette className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Creative Segment</h3>
                    <p className="text-white/80">Master the Visuals</p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-[#1877f2]/10 rounded-lg flex items-center justify-center mr-4">
                      <Palette className="w-6 h-6 text-[#1877f2]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0b2630]">Figma</h4>
                      <p className="text-gray-600 text-sm">
                        Design intuitive, user-focused interfaces using modern
                        UI/UX methodologies.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-[#1877f2]/10 rounded-lg flex items-center justify-center mr-4">
                      <Globe className="w-6 h-6 text-[#1877f2]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0b2630]">WordPress</h4>
                      <p className="text-gray-600 text-sm">
                        Develop and manage structured, responsive websites
                        aligned with strategic content practices.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              Every career has a summit—and reaching it takes more than
              ambition. Career Edge equips you with the skills, and direction to
              move forward with purpose. Take the step that leads upward. The
              ascent begins here.
            </p>
          </div>
        </div>
      </section>

      {/* Event Schedule */}
      <section className="pb-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0b2630] mb-6">
              Usual Event Schedule
            </h2>
            <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Day 1 */}
            <div className="bg-white hover:-translate-y-1 transition-all rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-br from-[#1877f2] to-[#0b2630] p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <Calendar className="w-8 h-8" />
                  <span className="text-2xl font-bold">Day 1</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Masterclasses</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700">
                  Participants engage in hands-on sessions led by experienced
                  professionals, focusing on practical tools and applications
                  relevant to each track.
                </p>
              </div>
            </div>

            {/* Day 2 */}
            <div className="bg-white hover:-translate-y-1 transition-all rounded-xl shadow-lg overflow-hidden hover:shadow-xl  duration-300">
              <div className="bg-gradient-to-br from-[#0b2630] to-[#1877f2] p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <Calendar className="w-8 h-8" />
                  <span className="text-2xl font-bold">Day 2</span>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  Hackathon & Industry Seminars
                </h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700">
                  Participants solve real-world challenges under time
                  constraints in a competitive hackathon format. The day also
                  features seminars from leading industry figures, offering
                  insight into emerging trends and expectations.
                </p>
              </div>
            </div>

            {/* Day 3 */}
            <div className="bg-white hover:-translate-y-1 transition-all rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-br from-[#1877f2] to-[#0b2630] p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <Calendar className="w-8 h-8" />
                  <span className="text-2xl font-bold">Day 3</span>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  Awards & Closing Ceremony
                </h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700">
                  Outstanding participants are recognized and awarded in a
                  formal closing session, followed by networking opportunities
                  with peers and invited guests.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center bg-secondary text-white px-6 py-3 rounded-full font-bold">
              <Mountain className="w-5 h-5 mr-2" />
              #PATHTOTHEPEAK
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0b2630] to-[#1877f2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready To Reach The Peak?
          </h2>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            Join Career Edge 2024 and embark on your journey to professional
            excellence. Master industry-relevant skills, compete in exciting
            challenges, and win amazing prizes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/events"
              className="bg-white text-[#0b2630] px-8 w-fit py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors duration-300 inline-flex items-center justify-center"
            >
              View other events <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
