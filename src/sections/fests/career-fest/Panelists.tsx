import SpeakerCard from "@/components/SpeakerCard";
import Link from "next/link";

const speakers = [
  {
    id: 1,
    name: "Sabbir Ahmed",
    title: "Country Manager",
    company: "VISA (Bangladesh, Nepal & Bhutan)",
    image:
      "https://ik.imagekit.io/byifopar1n/speakers/Tasnimul%20Islam%20Shoumik.png?updatedAt=1750105354026",
    designation: "Speaker",
  },
  {
    id: 2,
    name: "Dr. Jannatul Ferdaous",
    title: "Professor",
    company:
      "Department of Business Administration in Finance & Banking, Bangladesh University of Professionals",
    image:
      "https://ik.imagekit.io/byifopar1n/speakers/Dr.%20Jannatul%20Ferdaous.png?updatedAt=1750105354148",
    designation: "Panel Discussion Moderator",
  },
  {
    id: 3,
    name: "G M Kamrul Hassan",
    title: "Chief Executing Officer",
    company: "AKIJ Infotech, AKIJ BPL & Akij Telecom LTD",
    image:
      "https://ik.imagekit.io/byifopar1n/speakers/G%20M%20Kamrul%20Hassan.png?updatedAt=1750105354115",
    designation: "Speaker",
  },
  {
    id: 4,
    name: "Dr. Ummya Salma",
    company:
      "Department of Business Administration in Management Studies, Bangladesh University of Professionals",
    title: "Associate Professor",
    image:
      "https://ik.imagekit.io/byifopar1n/speakers/ummya.png?updatedAt=1749707327753",
    designation: "Speaker",
  },
];

export default function PanelistSection() {
  return (
    <section className="py-10 lg:py-20 bg-[#020C2B] text-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Title */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-3xl md:text-4xl lg:text-6xl xl:text-7xl font-bold uppercase">
              <span className="text-blue-400">Panel</span> Discussion
            </h2>
            <div className="flex-1 h-1 bg-white ml-4 hidden md:block"></div>
          </div>

          {/* Event Image with Overlay */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://ik.imagekit.io/byifopar1n/utilities/panel.png?updatedAt=1750363964580"
              alt="Panel Discussion Setup"
              className="w-full h-[500px] md:h-[600px] lg:h-[650px] object-cover"
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 bg-black/60 pt-20 lg:pt-36 flex flex-col justify-start items-center text-center px-4 sm:px-10">
              <h1 className=" text-2xl md:text-6xl xl:text-8xl mb-3 font-semibold">
                Emerging Industries
              </h1>
              <p className="text-white text-xl sm:text-2xl md:text-4xl font-bold leading-snug max-w-4xl">
                <span className="text-primary">Vis-à-vis</span> Future Career
                Opportunities:
                <br className="hidden sm:block" />
                <span className="block mt-2 ">
                  Preparing for Tomorrow’s Workplace
                </span>
              </p>

              <Link
                target="_blank"
                href="https://docs.google.com/forms/d/e/1FAIpQLScdgBR2kkJ9dHIUFeDwKx-f3Rtjwpofv7JO4ZJ1r0ahzM2hNw/viewform"
                className="mt-6 sm:mt-10 inline-block bg-gradient-to-r bg-primary hover:scale-105  text-white px-8 py-3 rounded-full text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl border border-primary hover:bg-white hover:text-primary active:scale-95 transition-all duration-300 ease-in-out"
              >
                Register Now
              </Link>
            </div>

            {/* Event Info (Location, Time, Date) */}
            <div className="absolute bottom-6 md:bottom-16 left-1/2 transform -translate-x-1/2 w-[90%] sm:w-[80%] p-4 sm:p-6 md:p-8 rounded-2xl">
              <div className="flex flex-col sm:flex-row justify-center gap-6 md:gap-16 items-center text-white text-center sm:text-left text-base sm:text-lg md:text-xl font-medium">
                {/* Location */}
                <div className="flex items-center gap-3">
                  <svg
                    className="w-6 h-6 md:w-8 md:h-8 text-blue-400"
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
                  <span>Shadhinota Auditorium</span>
                </div>

                {/* Time */}
                <div className="flex items-center gap-3">
                  <svg
                    className="w-6 h-6 md:w-8 md:h-8 text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>10:00 AM - 12:00 PM</span>
                </div>

                {/* Date */}
                <div className="flex items-center gap-3">
                  <svg
                    className="w-6 h-6 md:w-8 md:h-8 text-blue-400"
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
                  <span>JUNE 23, 2025</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Panelists Section Header */}
        <div className="flex items-center gap-4 mb-12">
          <div className="flex-1 h-1 bg-white hidden md:block"></div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-center md:text-left">
            <span className="text-blue-400">MEET OUR</span>{" "}
            <span className="text-white">PANELISTS</span>
          </h2>
          <div className="flex-1 h-1 bg-white hidden md:block"></div>
        </div>

        {/* Panelists Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {speakers.map((speaker) => (
            <SpeakerCard
              key={speaker.id}
              name={speaker.name}
              designation={speaker.designation}
              title={speaker.title}
              image={speaker.image}
              company={speaker.company}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
