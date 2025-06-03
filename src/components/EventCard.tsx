import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const EventCard = ({
  src,
  href,
  description,
  title,
}: {
  src: string;
  href: string;
  description: string;
  title: string;
}) => {
  return (
    <div className="hover:-translate-y-2 transition-all bg-[#53D1FF1C] rounded-md z-20">
      <div className="relative">
        <Image
          src={src}
          alt={href}
          width={512}
          height={268}
          className="w-full h-auto rounded-t-md shadow-lg"
        />
        <Link
          href={"/"}
          className="p-2 bg-secondary rounded-tl-2xl absolute bottom-0 right-0 flex items-center justify-center shadow-lg"
        >
          <ArrowUpRight className="w-12 h-12 text-primary bg-white rounded-full" />
        </Link>
      </div>
      <div className="px-8 py-4">
        <h3 className="text-2xl font-medium">{title}</h3>
        <p className="text-gray-600 text-sm pt-4 pb-8">{description}</p>
      </div>
    </div>
  );
};

export default EventCard;
