import SpeakerCard from "@/components/SpeakerCard";

const speakers = [
  {
    id: 1,
    name: "Dr. Wahiduddin Mahmud",
    title: "Planning and Education Adviser, People's Republic of Bangladesh",
    image:
      "https://ik.imagekit.io/byifopar1n/speakers/Wahiduddin.png?updatedAt=1749707327745",
  },
  {
    id: 2,
    name: "Mashrur Arefin",
    title: "Managing Director & Chief Executive Officer, City Bank PLC",
    image:
      "https://ik.imagekit.io/byifopar1n/speakers/mashrur.png?updatedAt=1749867925564",
  },
  {
    id: 3,
    name: "Mr Arif Khan CFA FCMA",
    title: "Vice Chairman, Shanta Asset Management Limited",
    image:
      "https://ik.imagekit.io/byifopar1n/speakers/arif.png?updatedAt=1749707327582",
  },
  {
    id: 4,
    name: "Dr. Ummya Salma",
    title:
      "Associate Professor, Department of Business Administration in Management Studies, BUP",
    image:
      "https://ik.imagekit.io/byifopar1n/speakers/ummya.png?updatedAt=1749707327753",
  },
];

export default function SpeakersSection() {
  return (
    <section className="py-16 lg:py-20" style={{ backgroundColor: "#020C2B" }}>
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-6xl xl:text-8xl font-bold">
            <span className="text-blue-400">MEET OUR</span>{" "}
            <span className="text-white">SPEAKERS</span>
          </h2>
          <div className="flex-1 h-1 bg-white ml-4"></div>
        </div>

        {/* Speakers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {speakers.map((speaker) => (
            <SpeakerCard
              key={speaker.id}
              name={speaker.name}
              title={speaker.title}
              image={speaker.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
