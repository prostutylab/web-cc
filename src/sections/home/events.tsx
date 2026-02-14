import EventCard from "@/components/EventCard";
import { ArrowRight } from "lucide-react";
import Link from "next/link";


const events = [
  {
    title: "BUP Career and Education Fest",
    description:
      "The Biggest flagship event where we connect students with top companies and educational institutions.",
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/career-fest.jpg?updatedAt=1750449400021",
    href: "/events/career-fest",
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
    href: "/events/board-in",
  },
  {
    title: "MIC- Make It Count",
    description: `MIC – Make It Count is one of the country’s most prestigious public speaking contests hosted by BUP Career Club`,
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/mic.png?updatedAt=1749865132899",
    href: "/events/mic",
  },
];

const EventsSection = () => {
  return (
    <section className="my-20 max-w-[1280px] w-[90%] mx-auto">
      {/* Section Title */}
      <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-center uppercase bg-gradient-to-r from-[#6aa5ff] via-[#3a77ff] to-[#56b0ff] text-transparent bg-clip-text">
        Upcoming Event
      </h2>

      {/* Event Image */}
      <div className="relative mt-8">
        <img
          src="/boardin.png"
          alt="Events Banner"
          className="w-full object-cover rounded-lg shadow-lg"
        />
        <Link
          href="https://docs.google.com/forms/d/e/1FAIpQLSdEdwIW45d0gOAyoRB6JPb5FwM-jU_KTgeYs8f64LKaARG-DQ/viewform?pli=1"
          className="absolute right-6 bottom-4 lg:bottom-10 hover:scale-105 transition-all flex gap-2 items-center p-2 text-sm sm:text-lg md:text-xl font-bold text-primary bg-white bg-opacity-80 backdrop-blur-md rounded-full shadow-lg"
        >
          Register Now
          <span>
            <ArrowRight className="bg-primary text-white rounded-full h-10 w-10 sm:h-14 sm:w-14" />
          </span>
        </Link>
      </div> 

      {/* Event Cards */}
      <div className="relative my-16 lg:py-28">
        {/* Decorative Headings */}
        <h2 className="text-6xl text-center sm:text-7xl lg:text-9xl lg:absolute z-0 top-0 left-0 font-extrabold uppercase bg-gradient-to-r from-[#6aa5ff] via-[#3a77ff] to-[#56b0ff] text-transparent bg-clip-text">
          OUR
        </h2>
        <h2 className="text-6xl sm:text-7xl lg:text-9xl text-center lg:absolute z-0 bottom-0 right-0 font-extrabold uppercase bg-gradient-to-r from-[#6aa5ff] via-[#3a77ff] to-[#56b0ff] text-transparent bg-clip-text">
          Events
        </h2>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-10 z-90">
          {events.map((event, idx) => {
            return (
              <EventCard
                key={idx}
                src={event.image}
                href={event.href || "/events"}
                description={event.description}
                title={event.title}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
