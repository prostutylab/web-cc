import Link from "next/link";
import {
  Trophy,
  Users,
  Mic,
  Target,
  Award,
  ArrowRight,
  MessageSquare,
  Star,
  Globe,
} from "lucide-react";

export default function MICPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 bg-gradient-to-br from-[#1877f2] via-[#1877f2]/90 to-[#0b2630] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-tight mb-6">
            Make It Count
          </h1>

          <div className="inline-flex items-center justify-center mb-6">
            <span className="block w-20 h-1 rounded-full bg-white/60"></span>
          </div>

          <p className="text-lg sm:text-xl font-medium max-w-3xl mx-auto leading-relaxed text-white/90">
            A National Public Speaking Competition
          </p>
        </div>
      </section>

      {/* About MIC */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0b2630] mb-6">
              About Make It Count
            </h2>
            <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 xl:gap-12 items-center lg:items-stretch my-20">
              {/* Image Container */}
              <div className="w-full lg:w-1/2 hover:-translate-y-1 transition-all flex-shrink-0">
                <img
                  src="https://ik.imagekit.io/byifopar1n/utilities/mic.png?updatedAt=1749865132899"
                  alt="MIC event"
                  className="w-full h-auto rounded-lg shadow-md object-cover lg:h-full"
                />
              </div>

              {/* Content Container */}
              <div className="w-full lg:w-1/2 hover:-translate-y-1 transition-all bg-white rounded-xl shadow-lg p-6 sm:p-8 lg:p-10 xl:p-12 flex flex-col justify-center">
                <div className="space-y-6">
                  <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                    Every great change in history began with someone brave
                    enough to speak up. MIC gives you that platform to make your
                    voice count and your ideas heard.MIC is an excellent
                    platform for showcasing your public speaking talent while
                    receiving feedback on improving them. It is a stage for you
                    to ideate and express; voice your opinion, jot out the nubs
                    and demand to be heard.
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
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">National Platform</h3>
              <p className="text-white/90">
                A prestigious stage that brings together the brightest minds
                from institutions across the country
              </p>
            </div>

            <div className="bg-gradient-to-br hover:-translate-y-1 transition-all from-orange-500 to-orange-600 rounded-xl p-8 text-white text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Voice Your Ideas</h3>
              <p className="text-white/90">
                Express your thoughts, share innovative ideas, and contribute to
                meaningful conversations
              </p>
            </div>

            <div className="bg-gradient-to-br hover:-translate-y-1 transition-all from-[#0b2630] to-[#1877f2] rounded-xl p-8 text-white text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Excellence Recognition</h3>
              <p className="text-white/90">
                Showcase your public speaking talent while receiving valuable
                feedback for improvement
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MIC 2022 Highlights */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#0b2630] to-[#1877f2] rounded-xl p-8 lg:p-12 text-white">
            <div className="text-center mb-8">
              <Trophy className="w-16 h-16 mx-auto mb-4 text-orange-300" />
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                A Legacy of Excellence
              </h3>
            </div>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-white/90 text-lg leading-relaxed mb-6">
                Make It Count 2022 started its journey with over 350
                participants hailing from 25 institutions all across the
                country. After three rigorous rounds of evaluation, the best
                speaker among the talented bunch was awarded as the champion.
              </p>
              <p className="text-white/90 text-lg leading-relaxed">
                MIC 2022 has proved to be one of the most fruitful in its
                history. With this high benchmark in mind, BUP Career Club aims
                toward even a better event in the coming years.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Competition Format */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0b2630] mb-6">
              Competition Format
            </h2>
            <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Round 1 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-br from-[#1877f2] to-[#0b2630] p-6 text-white">
                <div className="flex justify-between items-center mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <span className="text-xl font-bold">Round 1</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Preliminary Round</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  Initial screening where participants present their ideas and
                  demonstrate their speaking abilities. This round filters the
                  most promising speakers.
                </p>
              </div>
            </div>

            {/* Round 2 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 text-white">
                <div className="flex justify-between items-center mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <span className="text-xl font-bold">Round 2</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Semi-Final</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  Advanced round with more challenging topics and stricter
                  evaluation criteria. Participants face tougher competition and
                  detailed assessment.
                </p>
              </div>
            </div>

            {/* Round 3 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-br from-[#0b2630] to-[#1877f2] p-6 text-white">
                <div className="flex justify-between items-center mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <span className="text-xl font-bold">Round 3</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Grand Final</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  The ultimate showdown where the best speakers compete for the
                  championship title. Only the most eloquent and impactful
                  speakers reach this stage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Participate */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0b2630] mb-6">
              Why Participate in MIC?
            </h2>
            <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-[#1877f2]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mic className="w-8 h-8 text-[#1877f2]" />
              </div>
              <h3 className="text-lg font-bold text-[#0b2630] mb-3">
                Enhance Speaking Skills
              </h3>
              <p className="text-gray-600 text-sm">
                Develop confidence and eloquence in public speaking through
                expert feedback and practice
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-lg font-bold text-[#0b2630] mb-3">
                Network Building
              </h3>
              <p className="text-gray-600 text-sm">
                Connect with like-minded individuals and build lasting
                professional relationships
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-[#0b2630]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-[#0b2630]" />
              </div>
              <h3 className="text-lg font-bold text-[#0b2630] mb-3">
                Recognition & Prizes
              </h3>
              <p className="text-gray-600 text-sm">
                Gain national recognition and compete for prestigious awards and
                prizes
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-[#1877f2]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-[#1877f2]" />
              </div>
              <h3 className="text-lg font-bold text-[#0b2630] mb-3">
                Personal Growth
              </h3>
              <p className="text-gray-600 text-sm">
                Challenge yourself, overcome fears, and unlock your potential as
                a communicator
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}

      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0b2630] to-[#1877f2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Make It Count?
          </h2>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            Join Bangladesh&apos;s most prestigious public speaking competition.
            Share your ideas, inspire others, and compete with the nation&apos;s
            brightest minds. Your voice has the power to create change - make it
            count.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/events/mic/register"
              className="bg-orange-500 text-white px-8 py-4 rounded-lg font-bold hover:bg-orange-600 transition-colors duration-300 inline-flex items-center justify-center"
            >
              Register Now <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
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
