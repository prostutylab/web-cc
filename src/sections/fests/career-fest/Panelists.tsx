import SpeakerCard from "@/components/SpeakerCard";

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
    title: "Associate Professor",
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
    <section className="py-16 lg:py-20" style={{ backgroundColor: "#020C2B" }}>
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-6xl xl:text-8xl font-bold">
            <span className="text-blue-400">MEET OUR</span>{" "}
            <span className="text-white">PANELISTS</span>
          </h2>
          <div className="flex-1 h-1 bg-white ml-4"></div>
        </div>

        {/* Speakers Grid */}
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
