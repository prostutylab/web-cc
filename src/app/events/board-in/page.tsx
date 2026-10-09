import Link from "next/link";
import {
  CheckCircle,
  FileText,
  Users,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

import type { Metadata } from "next";
import { getEvent } from "@/lib/events";

const boardIn = getEvent("board-in");

export const metadata: Metadata = {
  title: boardIn.name,
  description:
    "Board-In is BUP Career Club's annual recruitment event. See how to apply to join the club.",
};

export default async function BoardInPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string }>;
}) {
  const params = await searchParams;
  const showSuccess = params?.success === "true";

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}

      {/* Success Banner */}
      {showSuccess && (
        <div className="pt-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                <p className="text-green-800 font-medium">
                  Registration successful! We have received your application.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 bg-gradient-to-br from-primary via-primary/90 to-secondary text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-tight mb-6">
            BOARD-IN
          </h1>

          <div className="inline-flex items-center justify-center mb-6">
            <span className="block w-20 h-1 rounded-full bg-white/60"></span>
          </div>

          <p className="text-lg sm:text-xl font-medium max-w-3xl mx-auto leading-relaxed text-white/90">
            Your ticket to infinite opportunities
          </p>
          
          <div className="mt-8">
            <Link
              href="https://docs.google.com/forms/d/e/1FAIpQLSdEdwIW45d0gOAyoRB6JPb5FwM-jU_KTgeYs8f64LKaARG-DQ/viewform?pli=1"
              className="inline-flex items-center bg-white text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg"
            >
              Register Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Event Overview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
              Event Overview
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 xl:gap-12 items-center lg:items-stretch my-20">
            {/* Image Container */}
            <div className="w-full lg:w-1/2 hover:-translate-y-1 transition-all flex-shrink-0">
              <img
                src="https://ik.imagekit.io/byifopar1n/utilities/boardin.png?updatedAt=1749780723468"
                alt="BOARD-IN recruitment event illustration"
                className="w-full h-auto rounded-lg shadow-md object-cover lg:h-full"
              />
            </div>

            {/* Content Container */}
            <div className="w-full lg:w-1/2 hover:-translate-y-1 transition-all bg-white rounded-xl shadow-lg p-6 sm:p-8 lg:p-10 xl:p-12 flex flex-col justify-center">
              <div className="space-y-6">
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                  BOARD-IN is the flagship recruitment event of BUP Career Club
                  where students of Bangladesh University of Professionals have
                  the opportunity to join one of the most active and impactful
                  clubs on campus. This competitive selection process identifies
                  candidates with exceptional potential, leadership qualities,
                  and a passion for career development.
                </p>
              </div>
            </div>
          </div>

          {/* Event Breakdown */}
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-secondary mb-2">
              Event Breakdown
            </h3>
            <p className="text-gray-600">
              Our comprehensive three-round selection process
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Round 1 */}
            <div className="bg-white hover:-translate-y-1  rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-br from-primary to-secondary p-6 text-white">
                <div className="flex justify-between items-center mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6" />
                  </div>
                  <span className="text-xl font-bold">Round 1</span>
                </div>
                <h3 className="text-xl font-bold mb-2">CV Submission</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  The first step highlights candidates academic and skill
                  strengths. Selected candidates move forward based on their
                  qualifications, achievements, and potential.
                </p>
              </div>
            </div>

            {/* Round 2 */}
            <div className="bg-white hover:-translate-y-1  rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-br from-secondary to-primary p-6 text-white">
                <div className="flex justify-between items-center mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <span className="text-xl font-bold">Round 2</span>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  Focused Group Discussion
                </h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  A focused group discussion to assess candidates communication
                  and critical thinking skills. This round evaluates how well
                  you work in teams and express your ideas.
                </p>
              </div>
            </div>

            {/* Round 3 */}
            <div className="bg-white hover:-translate-y-1  rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-br from-primary to-secondary p-6 text-white">
                <div className="flex justify-between items-center mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <span className="text-xl font-bold">Round 3</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Interview</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  Individual interviews are conducted to evaluate candidates
                  ability to take initiative and their fit with the club`s
                  goals. This is your chance to showcase your passion and
                  vision.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Previous Year Highlights */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
              BOARD-IN 2025 Highlights
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Registrations */}
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="text-5xl font-bold text-primary mb-4">600+</div>
              <h3 className="text-xl font-semibold text-secondary mb-2">
                Registrations
              </h3>
              <p className="text-gray-600">in just three days</p>
            </div>

            {/* Departments */}
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="text-5xl font-bold text-primary mb-4">10+</div>
              <h3 className="text-xl font-semibold text-secondary mb-2">
                Departments
              </h3>
              <p className="text-gray-600">from across the university</p>
            </div>

            {/* Selected Members */}
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="text-5xl font-bold text-primary mb-4">60+</div>
              <h3 className="text-xl font-semibold text-secondary mb-2">
                Selected Members
              </h3>
              <p className="text-gray-600">
                chosen for their exceptional qualities
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-secondary to-primary rounded-xl p-8 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">
                  How BOARD-IN is actually done?
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-1" />
                    <span>
                      Many applies to join through a competitive process.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-1" />
                    <span>CV submission, FGD, and a final interview.</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-1" />
                    <span>
                      Candidates were chosen for their teamwork, leadership, and
                      communication skills.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-1" />
                    <span>
                      Selected members received orientation and training for
                      their roles.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <h4 className="text-xl font-semibold mb-4">Testimonial</h4>
                <p className="italic text-white/90 mb-4">
                  Joining BUP Career Club through BOARD-IN was one of the best
                  decisions I made during my university life. The skills I
                  gained and the network I built have been invaluable for my
                  career.
                </p>
                <div className="flex items-center">
                
                  <div>
                    <p className="font-medium">Raisa Ahmed</p>
                    <p className="text-sm text-white/70">
                      Member, BOARD-IN 2023
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Process */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
              Registration Process
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {/* Steps */}
            <div>
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-secondary mb-6">
                  How to Apply
                </h3>
                <ol className="space-y-6">
                  <li className="flex">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">
                        Click Form Link
                      </h4>
                      <p className="text-gray-600">
                        Access the registration form through our website or
                        social media.
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">
                        Fill Out The Form
                      </h4>
                      <p className="text-gray-600">
                        Complete all required fields including personal
                        information, skills, and achievements.
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">
                        Upload CV & LinkedIn Link
                      </h4>
                      <p className="text-gray-600">
                        Attach your updated CV and provide your LinkedIn profile
                        link for review.
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                      4
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Submit</h4>
                      <p className="text-gray-600">
                        Review your application and submit. You will receive a
                        confirmation email.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>

              <div className="bg-secondary rounded-xl shadow-lg p-8 mt-8 text-white">
                <h3 className="text-xl font-bold mb-4">Pro Tips</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-1 text-primary" />
                    <span>Your picture must be formal</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-1 text-primary" />
                    <span>Add your LinkedIn profile link</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-1 text-primary" />
                    <span>Highlight your notable skills</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-1 text-primary" />
                    <span>Be concise but comprehensive</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Form Fields & CV Sample */}
            <div>
              <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
                <h3 className="text-2xl font-bold text-secondary mb-6">
                  Registration Form Fields
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="font-medium text-secondary mb-1">Name</p>
                    <p className="text-sm text-gray-500">Your full name</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="font-medium text-secondary mb-1">
                      Department
                    </p>
                    <p className="text-sm text-gray-500">
                      Your academic department
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="font-medium text-secondary mb-1">
                      Student ID
                    </p>
                    <p className="text-sm text-gray-500">
                      Your university ID number
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="font-medium text-secondary mb-1">
                      LinkedIn Profile
                    </p>
                    <p className="text-sm text-gray-500">
                      Link to your profile
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="font-medium text-secondary mb-1">
                      Your Skills
                    </p>
                    <p className="text-sm text-gray-500">
                      List your key skills
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="font-medium text-secondary mb-1">
                      Your Hobbies
                    </p>
                    <p className="text-sm text-gray-500">
                      What you enjoy doing
                    </p>
                  </div>
                  <div className="col-span-2 bg-gray-50 p-4 rounded-lg">
                    <p className="font-medium text-secondary mb-1">
                      Why do you want to join BUP CC?
                    </p>
                    <p className="text-sm text-gray-500">
                      Your motivation for joining
                    </p>
                  </div>
                  <div className="col-span-2 bg-gray-50 p-4 rounded-lg">
                    <p className="font-medium text-secondary mb-1">
                      Your Achievements
                    </p>
                    <p className="text-sm text-gray-500">
                      Notable accomplishments
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Life at BUPCC */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
              Life At BUPCC
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Image Placeholders - Replace with actual images */}
            <div className="bg-gray-200 h-fit rounded-xl overflow-hidden relative">
              <img
                src="https://ik.imagekit.io/byifopar1n/utilities/team.png?updatedAt=1749780128076"
                alt="Team Building Image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <h3 className="text-white font-bold text-xl">Team Building</h3>
              </div>
            </div>
            <div className="bg-gray-200 h-fit rounded-xl overflow-hidden relative">
              <img
                src="https://ik.imagekit.io/byifopar1n/utilities/event.png?updatedAt=1749780127978"
                alt="Event Management in career club"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <h3 className="text-white font-bold text-xl">
                  Event Management
                </h3>
              </div>
            </div>
            <div className="bg-gray-200 h-fit rounded-xl overflow-hidden relative">
              <img
                src="https://ik.imagekit.io/byifopar1n/utilities/development.png?updatedAt=1749780128024"
                alt="Professional development in career club"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <h3 className="text-white font-bold text-xl">
                  Professional Development
                </h3>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-700 text-lg max-w-3xl mx-auto mb-8">
              Being a part of BUP Career Club means joining a family of
              motivated individuals who work together to create impactful
              events, develop professional skills, and build lasting
              connections. Our members gain valuable experience in leadership,
              event management, marketing, and more.
            </p>
            <Link
              href="/events"
              className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-300"
            >
              Learn More About Our Activities{" "}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
