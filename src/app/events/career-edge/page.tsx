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

export default function CareerEdgePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-24 lg:py-32 bg-gradient-to-br from-primary via-white to-primary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center opacity-10"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary mb-6 leading-tight">
            Career Edge
          </h1>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-xl p-6 sm:p-8 max-w-3xl mx-auto border border-white/20 mb-8">
            <p className="text-primary text-lg sm:text-xl mb-4">
              Master skills and start your journey to the top
            </p>
          </div>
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
                    In today&apos;s competitive landscape, skills are your
                    currency. Career Edge equips you with the most sought-after
                    technical competencies while sharpening your problem-solving
                    abilities through our signature hackathon experience.Career
                    Edge is not just a training program - it is your launchpad
                    to professional excellence. Through intensive masterclasses,
                    hands-on workshops, and real-world challenges, we transform
                    potential into performance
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
                Intensive Training Program
              </h3>
              <p className="text-white/90">
                A comprehensive skill development program designed to elevate
                your professional capabilities
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#0b2630] hover:-translate-y-1 transition-all to-[#1877f2] rounded-xl p-8 text-white text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">
                Industry-Relevant Skills
              </h3>
              <p className="text-white/90">
                Build skills that are directly applicable and highly valued in
                todays competitive job market
              </p>
            </div>

            <div className="bg-gradient-to-br hover:-translate-y-1 transition-all from-[#1877f2] to-[#0b2630] rounded-xl p-8 text-white text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">
                Comprehensive Resources
              </h3>
              <p className="text-white/90">
                Access to extensive learning materials, tools, and expert
                guidance throughout your journey
              </p>
            </div>
          </div>

          {/* Is it just a training program? */}
          <div className="bg-gray-50 rounded-2xl p-8 lg:p-12 text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0b2630] mb-6">
              Is It Just A Training Program?
            </h3>
            <div className="max-w-3xl mx-auto">
              <p className="text-gray-700 text-lg mb-8">
                The skills gained through the program will be tested in a
              </p>
              <div className="bg-gradient-to-r from-[#1877f2] to-[#0b2630] text-white rounded-xl p-8 mb-6">
                <h4 className="text-3xl font-bold mb-2">HACKATHON</h4>
                <p className="text-xl">
                  SKILL ELEVATE HACKATHON WITH EXITING PRIZES
                </p>
              </div>
              <div className="inline-flex items-center bg-yellow-300 text-[#0b2630] px-6 py-3 rounded-full font-bold">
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
                        Master data analysis and visualization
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
                        Create powerful business intelligence dashboards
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
                        Design stunning user interfaces and prototypes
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
                        Build professional websites and manage content
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              Each masterclass will be complemented by an interactive session,
              offering participants the opportunity to engage directly with
              industry experts.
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
                <h3 className="text-xl font-bold mb-2">Masterclass 1 & 2</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700">
                  Kick off your learning journey with comprehensive
                  masterclasses covering the fundamentals of your chosen
                  segment.
                </p>
              </div>
            </div>

            {/* Day 2 */}
            <div className="bg-white hover:-translate-y-1 transition-all rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-br from-[#0b2630] to-[#1877f2] p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <Calendar className="w-8 h-8" />
                  <span className="text-2xl font-bold">Day 2</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Hackathon & Seminars</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700">
                  Put your skills to the test in our intensive hackathon,
                  complemented by insightful seminars from industry experts.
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
                  Closing & Prize Giving
                </h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700">
                  Celebrate your achievements at our closing ceremony with prize
                  distribution and networking opportunities.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center bg-yellow-300 text-[#0b2630] px-6 py-3 rounded-full font-bold">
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
              className="bg-white text-[#0b2630] px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors duration-300 inline-flex items-center justify-center"
            >
              View other events <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
