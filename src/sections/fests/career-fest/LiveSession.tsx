const liveSessions = [
  {
    id: 1,
    title: "MEET THE CEO",
    speakerName: "Mashrur Arefin",
    designation: "Managing Director & CEO",
    company: "City Bank PLC",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fknXSQClB74j7SI3fuWXLztTYrrDrU.png",
    date: "23rd June 2025",
    time: "2 PM - 3 PM",
    location: "Shadhinota Auditorium",
  },
  {
    id: 2,
    title: "TECH INNOVATION TALK",
    speakerName: "Dr. Sarah Rahman",
    designation: "Chief Technology Officer",
    company: "TechCorp Bangladesh",
    image: "/placeholder.svg?height=300&width=400",
    date: "24th June 2025",
    time: "3 PM - 4 PM",
    location: "Innovation Hub",
  },
  {
    id: 3,
    title: "STARTUP MASTERCLASS",
    speakerName: "Ahmed Hassan",
    designation: "Founder & CEO",
    company: "StartupBD",
    image: "/placeholder.svg?height=300&width=400",
    date: "25th June 2025",
    time: "4 PM - 5 PM",
    location: "Entrepreneur Center",
  },
  {
    id: 4,
    title: "STARTUP MASTERCLASS",
    speakerName: "Ahmed Hassan",
    designation: "Founder & CEO",
    company: "StartupBD",
    image: "/placeholder.svg?height=300&width=400",
    date: "25th June 2025",
    time: "4 PM - 5 PM",
    location: "Entrepreneur Center",
  },
];

export default function LiveSessionsSection() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-4 mb-12 lg:mb-16">
          <div className="flex-1 h-1 bg-gray-800"></div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl font-bold text-gray-800">
            OUR LIVE SESSIONS
          </h2>
        </div>
        {/* Sessions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {liveSessions.map((session) => (
            <div
              key={session.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Full Width Image */}
              <div className="w-full h-64">
                <img
                  src={session.image || "/placeholder.svg"}
                  alt={session.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card Content */}
              <div className="p-6">
                {/* Event Title */}
                <h3 className="text-xl font-bold text-blue-600 mb-2">
                  {session.title}
                </h3>

                {/* Speaker Info */}
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-1">
                    {session.speakerName}
                  </h4>
                  <p className="text-gray-700 text-sm mb-1">
                    {session.designation}
                  </p>
                  <p className="text-blue-600 text-sm font-medium">
                    {session.company}
                  </p>
                </div>

                {/* Event Details */}
                <div className="space-y-3 mb-6">
                  {/* Date & Time */}
                  <div className="flex items-center gap-3 text-gray-700">
                    <svg
                      className="w-4 h-4 text-blue-600 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="text-sm">
                      {session.date} • {session.time}
                    </span>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-3 text-gray-700">
                    <svg
                      className="w-4 h-4 text-blue-600 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span className="text-sm">{session.location}</span>
                  </div>
                </div>

                {/* Register Button */}
                <button className="w-full  bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300">
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
