import Link from "next/link";

const EventCard = ({
  src,
  href = "/events",
  description,
  title,
}: {
  src: string;
  href: string;
  description: string;
  title: string;
}) => {
  return (
    <Link
      href={href}
      className="hover:-translate-y-2 transition-all bg-[#53D1FF1C] rounded-xl z-20 group"
    >
      <div className="relative aspect-[16/9] overflow-hidden rounded-t-xl">
        <img src={src} alt={title} className="w-full h-full object-cover" />
      </div>

      <div className="px-8 py-6 flex flex-col justify-between min-h-[240px]">
        <div>
          <h3 className="text-2xl font-semibold text-gray-900">{title}</h3>
          <p className="text-gray-600 text-base mt-4">{description}</p>
        </div>

        <div className="mt-6">
          <div className="inline-block bg-blue-600 text-white text-base md:text-lg font-medium px-6 py-3 rounded-md group-hover:bg-blue-700 transition">
            View Event →
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
