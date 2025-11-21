import Link from "next/link";
import { Member } from "./MembersPage";
import { FaFacebook, FaLinkedin } from "react-icons/fa6";

const MemberCard = ({ member }: { member: Member }) => {
  return (
    <div className="flex flex-col bg-white rounded-tl-4xl rounded-br-4xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full">
      {/* Profile Image */}
      <div className="relative w-full aspect-square bg-gradient-to-br ">
        <img
          src={member.imageUrl || "/placeholder.svg"}
          alt={member.name}
          className="absolute rounded-br-4xl inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Member Info + Social Links */}
      <div className="p-4 flex flex-col flex-1">
        {/* This grows and pushes icons to the bottom */}
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-1">
            {member.name}
          </h3>
          <p className="text-gray-600 text-sm mb-4 leading-relaxed">
            {member.designation}
          </p>
        </div>

        {/* Social Links */}
        <div className="flex space-x-3">
          {member.facebookUrl && (
            <Link
              href={member.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors duration-300"
            >
              <FaFacebook className="w-4 h-4" />
            </Link>
          )}
          {member.linkedinUrl && (
            <Link
              href={member.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors duration-300"
            >
              <FaLinkedin className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default MemberCard;
