import Link from "next/link";
import {
  Target,
  Eye,
  Heart,
  Users,
  Briefcase,
  Award,
  Calendar,
  TrendingUp,
} from "lucide-react";

import EventCard from "@/components/EventCard";

const events = [
  {
    title: "Career & Education Fest",
    description: `This is the largest job fest of Bangladesh University Of Professionals`,
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/career-fest.jpg?updatedAt=1749863601229",
  },
  {
    title: "Career Edge",
    description:
      "Let's give you an edge in your career path. Put you ahead from the rest of the world.",
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/careeredge.png?updatedAt=1749861413800",
    href: "/events/career-edge",
  },
  {
    title: "Board In",

    description:
      "Every successful career begins with a choice — a decision to take the first step...",
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/boardin.png?updatedAt=1749780723468",
  },
  {
    title: "MIC- Make It Count",
    description: `MIC – Make It Count is one of the country’s most prestigious public speaking contests hosted by BUP Career Club`,
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/mic.png?updatedAt=1749865132899",
    href: "/events/mic",
  },
];

export const metadata = {
  title: "About Us",
  description:
    "Learn about BUP Career Club, our story, mission, vision, values, and signature events that empower future leaders.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 bg-gradient-to-br from-[#1877f2] via-[#1877f2]/90 to-[#0b2630] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-tight mb-6">
            About Us
          </h1>

          <div className="inline-flex items-center justify-center mb-6">
            <span className="block w-20 h-1 rounded-full bg-white/60"></span>
          </div>

          <p className="text-lg sm:text-xl font-semibold max-w-2xl mx-auto leading-relaxed text-white/80 mb-2">
            Our Motto
          </p>
          <p className="text-2xl sm:text-3xl font-bold max-w-3xl mx-auto text-white/90">
            Empowering the Future Leaders
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#0b2630] mb-6">
              Our Story
            </h2>
            <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Story Content */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-[#1877f2]">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-[#1877f2]/10 rounded-full flex items-center justify-center mr-4">
                    <Calendar className="w-6 h-6 text-[#1877f2]" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#0b2630]">
                      January 7, 2016
                    </p>
                    <p className="text-gray-600">Foundation Date</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  The final stretch of academic life often blurs the line
                  between excitement and the uncertainty of what comes next.
                  Countless graduates step into the professional world unaware
                  of the possibilities around them, while others struggle to
                  find the right direction to follow, leading to the foundation
                  of BUP Career Club.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-[#0b2630]/10 rounded-full flex items-center justify-center mr-4">
                    <Users className="w-6 h-6 text-[#0b2630]" />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-[#0b2630]">
                      Founded by
                    </p>
                    <p className="text-[#1877f2] font-semibold">
                      Asif Ahmed Tonmoy
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Determined to quell the growing uncertainty among students
                  stepping into the career landscape, BUP Career Club came to
                  life by the initiative of Asif Ahmed Tonmoy, who now serves as
                  a Global EDP Specialist at OXFAM Great Britain.
                </p>
              </div>
            </div>

            {/* Visual Elements */}
            <div className="relative">
              <div className="bg-gradient-to-br from-[#0b2630] to-[#1877f2] rounded-2xl p-8 text-white">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-4">What We Do</h3>
                  <div className="w-16 h-1 bg-white/30 mx-auto rounded-full"></div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">
                        Industry-University Alliance
                      </h4>
                      <p className="text-white/80 text-sm">
                        Introducing students to the professional world through
                        industry exposure and opening pathways to career
                        opportunities.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Skill Development</h4>
                      <p className="text-white/80 text-sm">
                        Empowering students with practical skills and experience
                        to thrive in professional environments.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Career Placement</h4>
                      <p className="text-white/80 text-sm">
                        Facilitating recruitment activities and guiding
                        graduates to secure roles in esteemed organizations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -bottom-16 md:-bottom-6 -right-0 md:-right-6 bg-white rounded-xl p-6 shadow-xl border border-gray-100">
                <div className="text-center">
                  <p className="text-3xl font-bold text-[#1877f2]">8+</p>
                  <p className="text-gray-600 text-sm font-medium">
                    Years of Excellence
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Extended Story */}
          <div className="mt-16">
            <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
              <p className="text-gray-700 leading-relaxed text-lg mb-8">
                BUP Career Club aims to serve as a key platform for
                strengthening the alliance between academia and industry. Acting
                as the primary point of contact with leading organizations, the
                club actively facilitates recruitment processes by placing
                graduates in structured assessment systems with prospective
                companies. In addition, it remains committed to preparing
                students with the skills and expertise essential to succeed in
                diverse professional settings.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                Every year, BUP Career Club organizes four signature events that
                define its legacy. BUP Career and Education Fest, its flagship
                event, brings together top companies for a three-day job fair
                and insightful seminars. MIC - Make It Count is a prestigious
                public speaking competition that attracts talented speakers from
                all over the country. BUP Career Edge offers intensive workshops
                designed to enhance the skill sets of undergraduate and graduate
                students. Lastly, Board-In serves as the club’s annual
                recruitment event. Alongside these, the club regularly arranges
                seminars, webinars, and roadshows featuring renowned
                organizations and industry leaders to further enrich students’
                career journeys.Through these initiatives, BUP Career Club
                continues to shape pathways for students to step confidently
                into their professional lives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#0b2630] mb-6">
              Our Foundation
            </h2>
            <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Mission */}
            <div className="group">
              <div className="bg-gradient-to-br from-[#1877f2] to-[#0b2630] rounded-2xl p-8 text-white h-full transform transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold">Mission</h3>
                </div>
                <p className="text-white/90 leading-relaxed text-center">
                  To act as the placement centre for the students as well as the
                  official liaison between the corporate entities and the
                  students of Bangladesh University of Professionals.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="group">
              <div className="bg-gradient-to-br from-[#0b2630] to-[#1877f2] rounded-2xl p-8 text-white h-full transform transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Eye className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold">Vision</h3>
                </div>
                <p className="text-white/90 leading-relaxed text-center">
                  To play a major role in shaping up the careers of all the
                  students of Bangladesh University Professionals and inspiring
                  them to become the future leaders.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="group md:col-span-2 lg:col-span-1">
              <div className="bg-gradient-to-br from-gray-700 to-[#0b2630] rounded-2xl p-8 text-white h-full transform transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold">Our Values</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-white/90">Excellence</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-white/90">Innovation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-white/90">Integrity</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-white/90">Collaboration</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Events */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#0b2630] mb-6">
              Our Signature Events
            </h2>
            <div className="w-24 h-1 bg-[#1877f2] mx-auto rounded-full"></div>
            <p className="text-gray-600 mt-6 text-lg max-w-2xl mx-auto">
              Driven by our vision of empowering future leaders, we host four
              signature events each year, designed to shape student journeys
              beyond the classroom.
            </p>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2  gap-6 sm:gap-10 z-90">
            {events.map((event, idx) => {
              return (
                <EventCard
                  key={idx}
                  src={event.image}
                  href={"/events"}
                  description={event.description}
                  title={event.title}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0b2630] to-[#1877f2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Join Our Journey
          </h2>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            Be part of a community that is dedicated to empowering the future
            leaders of Bangladesh. Together, we can shape careers and build a
            brighter tomorrow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/members"
              className="bg-white text-[#1877f2] px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-300"
            >
              Meet Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
