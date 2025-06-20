import Link from "next/link";

const liveSessions = [
  {
    id: 1,
    title: "MEET THE CEO",
    speakerName: "Mashrur Arefin",
    designation: "Managing Director & CEO",
    company: "City Bank PLC",
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/meet%20the%20ceo.png?updatedAt=1750310363925",
    date: "23rd June 2025",
    time: "2:00 PM - 3:00 PM",
    location: "Shadhinota Auditorium",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSfgX_invNsIYAjI-FMVT2rp2-vTBHsAsEaIWC6A9FM5hNwA1w/viewform",
  },
  {
    id: 2,
    title: "Navigating your first job",
    speakerName: "K M Sabbir Ahmed",
    designation: "Director - Human Resources",
    company: "Marico Bangladesh",
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/km%20sabbir.png?updatedAt=1750310363920",
    date: "24th June 2025",
    time: "4:00 PM - 5:00 PM",
    location: "Bijoy Auditorium",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSfLsTI_aCBFnk87ZnZHPBWCGrkGlwy83_zPABREC-jOcZl4nQ/viewform",
  },
  {
    id: 3,
    title: "The IELTS Game Plan",
    speakerName: "Sanju Ahmed",
    designation: "Senior IELTS Instructor",
    company: "Mentors' Study Abroad",
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/mentors1.png?updatedAt=1750397796088",
    date: "24th June 2025",
    time: "10:30 AM - 11:30 AM",
    location: "Bijoy Auditorium",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSeNj3XaaYG7h5S72E-3pXh1miq4cRsM6hu4xChc_-92Sczfbw/viewform",
  },
  {
    id: 4,
    title: "Fintech Forward",
    speakerName: "Ali Ahmed",
    designation: "Chief Commercial Officer",
    company: "bKash",
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/ali%20ahmed.png?updatedAt=1750440751439",
    date: "24th June 2025",
    time: "12:00 PM - 1:00 PM",
    location: "Shadhnota Auditorium",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSez5KFTbfnT2SLJGMhV6Gzw--ZZ-PiVECqtlermT0SabBMNfA/viewform",
  },
  {
    id: 5,
    title: "From BUP to the World",
    speakerName: "Almas Khondoker",
    designation: "General Manager",
    company: "Mentors' Study Abroad",
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/mentors2.png?updatedAt=1750397796091",
    date: "24th June 2025",
    time: "2:00 PM - 3:00 PM",
    location: "Bijoy Auditorium",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLScB3c7T9gmUXkUy4Ie5acQk2GOIo0n3tCwBGkP-zT7h0k41pw/viewform",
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
          {liveSessions.map((session) => (
            <div
              key={session.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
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
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  {/* Event Title */}
                  <h3 className="text-xl uppercase font-bold text-blue-600 mb-2">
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
                </div>

                {/* Register Button */}
                <Link
                  href={session.registrationLink || "#"}
                  className="mt-auto w-full text-center bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
                >
                  Register Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
