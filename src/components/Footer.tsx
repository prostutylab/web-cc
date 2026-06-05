import { Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Section - Main Heading */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-white font-bold leading-tight">
              EMPOWERING
              <br />
              THE FUTURE
              <br />
              LEADERS
            </h2>

            {/* Social Media Icons */}
            <div className="flex space-x-4 pt-4">
              {/* Facebook */}

              <Link
                href="https://www.facebook.com/bupcareerclub"
                target="_blank"
                className="hover:-translate-y-1 rounded-lg bg-white shadow-lg p-2 transition-all duration-300 text-white"
                aria-label="Facebook"
              >
                <FaFacebookF fill="#1877f2" size={32} />
              </Link>
              <Link
                href="https://www.linkedin.com/company/bup-career-club"
                target="_blank"
                className=" hover:-translate-y-1 rounded-lg bg-white shadow-lg p-2 transition-all duration-300 text-white"
                aria-label="Facebook"
              >
                <FaLinkedinIn fill="#0077B5" size={32} />
              </Link>
              <Link
                href="https://www.instagram.com/bup_career_club"
                target="_blank"
                className=" hover:-translate-y-1 rounded-lg bg-white shadow-lg p-2 transition-all duration-300 text-white"
                aria-label="Facebook"
              >
                <FaInstagram fill="#c32aa3" size={32} />
              </Link>
              <Link
                href="https://www.youtube.com/channel/UCVrSw_V-1wUWFU4HjAqxBGA"
                target="_blank"
                className=" hover:-translate-y-1 rounded-lg bg-white shadow-lg p-2 transition-all duration-300 text-white"
                aria-label="Facebook"
              >
                <FaYoutube fill="#ff0000" size={32} />
              </Link>
            </div>
          </div>

          {/* Right Section - Contact Information */}
          <div className="space-y-6 lg:pl-8">
            {/* Address */}
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm md:text-base leading-relaxed">
                  Bangladesh University of Professionals Mirpur
                  <br />
                  Cantonment, Dhaka- 1216, Bangladesh
                </p>
              </div>
            </div>

            {/* Phone Numbers */}
            <div className="flex items-start space-x-3">
              <Phone className="w-5 h-5 mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm md:text-base">
                  Mobile:{" "}
                  <Link href="tel:+8801756972117" className="hover:underline">
                    +8801756972117
                  </Link>{" "}
                  <Link href="tel:+8801713095147" className="hover:underline">
                    +8801713095147
                  </Link>
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-3">
              <Mail className="w-5 h-5 mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm md:text-base">
                  Email:{" "}
                  <Link
                    href="mailto:bupcareerclub@gmail.com"
                    className=" hover:underline"
                  >
                    bupcareerclub@gmail.com
                  </Link>
                </p>
              </div>
            </div>

            {/* Additional Information */}
            <div className="pt-4 space-y-3">
              <p className="text-sm md:text-base leading-relaxed opacity-90">
                For any inquiries, questions or commendations, please
                <br />
                send us an e-mail to: bupcareerclub@gmail.com
              </p>

              <p className=" text-sm md:text-base leading-relaxed opacity-90">
                To apply for a job with BUP CAREER CLUB, please send a<br />
                cover letter together with your Curriculum Vitae to:
                <br />
                bupcareerclub@gmail.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
