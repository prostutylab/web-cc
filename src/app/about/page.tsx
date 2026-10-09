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

import Image from "next/image";
import MemberPhoto from "@/components/MemberPhoto";
import EventCard from "@/components/EventCard";
import FadeIn from "@/components/FadeIn";
import AboutAnimatedSections from "@/components/AboutAnimatedSections";
import { EVENTS, getEvent } from "@/lib/events";
import { getCurrentPresident } from "@/lib/members";
import { CLUB_FOUNDED, formatFounded, yearsSince } from "@/lib/site";

const fest = getEvent("education-fest");
const edge = getEvent("career-edge");
const boardIn = getEvent("board-in");
const mic = getEvent("mic");

export const metadata = {
  title: "About Us",
  description:
    "Learn about BUP Career Club, our story, mission, vision, values, and signature events that empower future leaders.",
};

export default async function AboutPage() {
  // The current President comes from the members table. If it cannot be read, or
  // nobody has the exact designation "President", that block is simply hidden.
  const president = await getCurrentPresident().catch(() => null);
  const years = yearsSince(CLUB_FOUNDED);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 bg-gradient-to-br from-primary via-primary/90 to-secondary text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn direction="down" duration={0.6}>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-tight mb-6 text-white">
              About Us
            </h1>
          </FadeIn>

          <FadeIn delay={0.15} duration={0.5}>
            <div className="inline-flex items-center justify-center mb-6">
              <span className="block w-20 h-1 rounded-full bg-white/60"></span>
            </div>
          </FadeIn>

          <FadeIn delay={0.25} duration={0.5}>
            <p className="text-lg sm:text-xl font-semibold max-w-2xl mx-auto leading-relaxed text-white/80 mb-2">
              Our Motto
            </p>
            <p className="text-2xl sm:text-3xl font-bold max-w-3xl mx-auto text-white/90">
              Empowering the Future Leaders
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-6">
                Our Story
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
            </div>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Story Content */}
            <div className="space-y-6">
              <FadeIn direction="left" delay={0.05}>
                <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-primary">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                      <Calendar className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-secondary">
                        {formatFounded()}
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
              </FadeIn>

              <FadeIn direction="left" delay={0.15}>
                <div className="bg-white rounded-xl p-8 shadow-lg">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mr-4">
                      <Users className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-secondary">
                        Founded by
                      </p>
                      <p className="text-primary font-semibold">
                        Asif Ahmed Tonmoy
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    Determined to quell the growing uncertainty among students
                    stepping into the career landscape, BUP Career Club came to
                    life by the initiative of Asif Ahmed Tonmoy, who now serves
                    as a Global EDP Specialist at OXFAM Great Britain.
                  </p>
                </div>
              </FadeIn>
            </div>

            {/* Visual Elements */}
            <FadeIn direction="right" delay={0.1}>
              <div className="relative">
                <div className="bg-gradient-to-br from-secondary to-primary rounded-2xl p-8 text-white">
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

                {/* Years since founding, computed from the founding date */}
                <div className="mt-4 flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-md">
                  <p className="text-4xl font-bold text-primary">{years}</p>
                  <p className="text-sm font-medium text-gray-700">
                    years since the club was founded on {formatFounded()}
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Extended Story */}
          <FadeIn direction="up" delay={0.1}>
            <div className="mt-16">
              <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
                <p className="text-gray-700 leading-relaxed text-lg mb-6">
                  BUP Career Club connects the university with employers. It is
                  the contact point between companies and BUP students, it helps
                  run recruitment activities, and it prepares students with the
                  skills they need for work.
                </p>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Every year the club runs four events: {fest.name}, a job fair
                  with seminars; {mic.name}, a public speaking competition for
                  students; {edge.name}, skill workshops for undergraduate and
                  graduate students; and {boardIn.name}, the club&apos;s annual
                  recruitment event. During the year it also holds seminars,
                  webinars and roadshows with companies.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* People and photos */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <figure className="overflow-hidden rounded-2xl border border-gray-100 shadow-lg">
              <div className="relative aspect-[3/2] w-full">
                <Image
                  src="/homepage/cc-image.jpg"
                  alt="A large group of students and guests at a BUP Career Club event"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-4 text-sm text-gray-600">
                Students and guests at a BUP Career Club event.
              </figcaption>
            </figure>

            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-secondary sm:text-4xl">
                The people behind the club
              </h2>
              <div className="rounded-xl border border-gray-100 bg-gray-50 p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                  Founder
                </p>
                <p className="mt-1 text-xl font-bold text-secondary">
                  Asif Ahmed Tonmoy
                </p>
                <p className="mt-1 text-sm text-gray-600">
                  Started BUP Career Club on {formatFounded()}.
                </p>
              </div>
              {president && (
                <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-gray-50 p-6">
                  <div className="w-20 shrink-0 overflow-hidden rounded-lg">
                    <MemberPhoto src={president.imageUrl} name={president.name} sizes="80px" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                      Current President
                    </p>
                    <p className="mt-1 text-xl font-bold text-secondary">
                      {president.name}
                    </p>
                  </div>
                </div>
              )}
              <Link
                href="/members"
                className="inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline"
              >
                See all members
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-6">
                Our Foundation
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
            </div>
          </FadeIn>

          {/* Animated staggered cards — client component */}
          <AboutAnimatedSections />
        </div>
      </section>

      {/* Signature Events */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-6">
                Our Signature Events
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
              <p className="text-gray-600 mt-6 text-lg max-w-2xl mx-auto">
                Driven by our vision of empowering future leaders, we host four
                signature events each year, designed to shape student journeys
                beyond the classroom.
              </p>
            </div>
          </FadeIn>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
            {EVENTS.map((event, idx) => (
              <FadeIn key={event.slug} direction="up" delay={idx * 0.1}>
                <EventCard
                  src={event.image}
                  href={event.href}
                  description={event.description}
                  title={event.name}
                />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <FadeIn direction="up">
        <section className="py-16 sm:py-20 bg-gradient-to-br from-secondary to-primary">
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
                className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-300"
              >
                Meet Our Team
              </Link>
            </div>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
