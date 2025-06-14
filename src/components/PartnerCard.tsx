interface PartnerCardProps {
  name: string;
  role: string;
  logo: string;
  description?: string;
}

export default function PartnerCard({ name, role, logo }: PartnerCardProps) {
  return (
    <div className="bg-white hover:-translate-y-1 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200">
      {/* Role Badge */}
      <div className="px-6 py-4">
        <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-gray-100 text-gray-800 border border-gray-200 mb-4">
          {role}
        </span>

        {/* Square Logo */}
        <div className="flex justify-center bg-gray-50 rounded-lg">
          <img
            src={logo || "/placeholder.svg"}
            alt={`${name} logo`}
            className="object-contain w-fit"
          />
        </div>

        {/* Partner Name */}
        <h3 className="text-xl font-bold text-gray-800 mb-2">{name}</h3>
      </div>
    </div>
  );
}
