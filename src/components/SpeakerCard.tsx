interface SpeakerCardProps {
  name: string;
  title: string;
  image: string;
  company: string;
  designation: string;
}

export default function SpeakerCard({
  name,
  title,
  image,
  company,
  designation
}: SpeakerCardProps) {
  return (
    <div className="bg-gray-800/50 rounded-lg overflow-hidden max-w-90 mx-auto border border-gray-700/50 hover:border-blue-400/50 transition-all duration-300 hover:transform hover:-translate-y-1">
      <div className="aspect-[5/5] relative">
        <img src={image} alt={name} className="object-cover" />
      </div>
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg">{name}</h3>
        <p className="text-blue text-blue-400 text-sm mb-2 font-semibold">{designation}</p>
        <p className="text-white font-semibold text-sm leading-relaxed">{title}</p>
        <p className="text-blue text-white text-sm">{company}</p>
      </div>
    </div>
  );
}
