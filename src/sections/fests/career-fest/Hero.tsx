export default function HeroSection() {
  return (
    <section className="min-h-screen">
      {/* Hero Image Section with Overlaid Text */}
      <div className="relative h-[30vh] md:h-[60vh] lg:h-[80vh]">
        <img
          src="https://ik.imagekit.io/byifopar1n/utilities/suit.png?updatedAt=1749867412310"
          alt="Professional background"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Logo and Main Heading Overlaid on Image */}
        <div className="absolute bottom-12 justify-center flex items-center w-full">
          <div className="flex items-center gap-6">
            <div className="flex-shrink-0">
              <img
                src="https://ik.imagekit.io/byifopar1n/utilities/logo.png?updatedAt=1749867209508"
                alt="BUP Logo"
                className="w-20 h-20 lg:w-36 lg:h-36 xl:h-46 xl:w-46"
              />
            </div>
            <div>
              <p className="text-white text-xl">East Coast Group Presents</p>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-8xl font-bold text-white leading-tight">
                BUP CAREER &
                <br />
                EDUCATION FEST <span className="text-blue-400">2025</span>
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="relative" style={{ backgroundColor: "#020C2B" }}>
        <div className="container mx-auto px-6 py-12 lg:py-16">
          {/* Description */}
          <div className="mb-16 lg:mb-20">
            <p className="text-gray-300 text-sm lg:text-lg leading-relaxed max-w-6xl mb-4">
              BUP Career and Education Fest is the flagship initiative of BUP
              Career Club, designed to bridge the gap between academia and
              industry through an engaging and purposeful experience. As one of
              the most anticipated events on campus, it brings together over 35
              renowned companies from diverse industries, offering students
              direct access to walk-in interviews, insightful seminars, and
              valuable networking opportunities, all under one roof.
            </p>
            <p className="text-gray-300 text-sm lg:text-lg leading-relaxed max-w-6xl">
              Held at the premises of Bangladesh University of Professionals
              (BUP), the fest caters to students from all faculties and
              departments. It serves as a dynamic platform for students to
              explore career possibilities, interact directly with industry
              professionals, and gain real-world insights into current market
              demands. Through strategic collaboration with leading
              organizations, BUP Career and Education Fest serves as a catalyst
              for professional growth, ensuring BUP students are prepared to
              thrive in today’s competitive job market.
            </p>
          </div>

          {/* What You Can Expect Section */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-grow h-1 bg-white"></div>
              <h2 className="text-2xl sm:text-4xl md:text-6xl lg:text-8xl font-bold text-white">
                WHAT YOU CAN EXPECT?
              </h2>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 my-16">
              <div className="text-center">
                <div className="text-4xl lg:text-7xl font-bold text-white mb-2">
                  35+
                </div>
                <div className="text-blue-400 text-2xl font-medium">
                  Companies
                </div>
              </div>

              <div className="text-center">
                <div className="text-4xl lg:text-7xl font-bold text-white mb-2">
                  2000+
                </div>
                <div className="text-blue-400 text-2xl font-medium ">
                  Participations
                </div>
              </div>

              <div className="text-center ">
                <div className="text-4xl lg:text-7xl font-bold text-white mb-2">
                  19
                </div>
                <div className="text-blue-400 text-2xl font-medium">
                  Departments
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
