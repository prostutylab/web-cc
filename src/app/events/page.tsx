import EventCard from "@/components/EventCard";

const events = [
  {
    title: "Career & Education Fest",
    description: `This is the largest job fest of Bangladesh University Of Professionals`,
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/career-fest.jpg?updatedAt=1749863601229",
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

const Events = () => {
  return (
    <>
      <section className="relative py-20 sm:py-24 lg:py-32 bg-gradient-to-br from-[#1877f2] via-white to-primary">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center opacity-10"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl uppercase sm:text-5xl lg:text-6xl font-extrabold text-primary mb-8 leading-tight">
            OUR TRADEMARK EVENTS
          </h1>
          <div className="bg-white/10 backdrop-blur-sm text-primary rounded-xl p-6 sm:p-8 max-w-2xl mx-auto border border-white/20">
            <p className="text-2xl sm:text-3xl font-bold">
              The events that make us UNIQUE
            </p>
          </div>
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
