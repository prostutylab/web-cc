import EventCard from "@/components/EventCard";

const events = [
  {
    title: "Career & Education Fest",
    description: `This is the largest job fest of Bangladesh University Of Professionals`,
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/career-fest.jpg?updatedAt=1750449400021",
    href: "/events/education-fest",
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

export const metadata = {
  title: "Events",
  description:
    "Explore our signature events that define our vision and set us apart. Discover what makes our journey truly exceptional.",
};

const Events = () => {
  return (
    <>
      <section className="relative py-24 lg:py-32 bg-gradient-to-br from-[#1877f2] via-[#1877f2]/90 to-[#0b2630] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-tight mb-6">
            Our Signature Events
          </h1>

          <div className="inline-flex items-center justify-center mb-6">
            <span className="block w-20 h-1 rounded-full bg-white/60"></span>
          </div>

          <p className="text-lg sm:text-xl font-medium max-w-3xl mx-auto leading-relaxed text-white/90">
            These are the moments that define us, shape our vision, and set us
            apart. Discover what makes our journey truly exceptional.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative grid grid-cols-1 sm:grid-cols-2  gap-6 sm:gap-10 z-90">
            {events.map((event, idx) => {
              return (
                <EventCard
                  key={idx}
                  src={event.image}
                  href={event.href}
                  description={event.description}
                  title={event.title}
                />
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default Events;
