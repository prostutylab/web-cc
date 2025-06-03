"use client";

import { Briefcase, Info, Mic, Network, TrendingUp, Users } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-b from-[#0059D5] to-[#fff] pt-24 text-white">
      {/* Heading */}
      <h1 className="text-center font-bold leading-tight px-4 text-[clamp(2rem,6vw,5rem)]">
        Empowering <br /> the Future Leaders
      </h1>

      <div className="relative w-full">
        <Image
          src="/cc-panel.png"
          alt="career club panel"
          width={1318}
          height={485}
          className="w-full z-20 h-auto -mt-6 sm:-mt-8 object-cover opacity-65 mix-blend-luminosity"
          priority
        />

        {/* Cloud Image - should be behind, so lower z-index */}
        <div className="absolute mix-blend-screen -top-40 right-8 ">
          <Image
            src={"/cloud.png"}
            width={940}
            height={530}
            alt="cloud image"
            className="opacity-50"
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fff] opacity-50"></div>

        {/* Bottom Cards Section */}
        <div className="lg:absolute mt-4 lg:mt-0 w-full bottom-0 z-10 pb-6 sm:pb-10 lg:pb-16 px-3 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 xs:gap-3 sm:gap-4 lg:gap-6">
              {[
                {
                  icon: Briefcase,
                  title: "Creating Job",
                  subtitle: "Opportunities",
                },
                { icon: Info, title: "Career", subtitle: "Counseling" },
                { icon: Users, title: "Corporate", subtitle: "Communication" },
                {
                  icon: Network,
                  title: "Networking",
                  subtitle: "Opportunities",
                },
                { icon: Mic, title: "Public", subtitle: "Speaking" },
                { icon: TrendingUp, title: "Skill", subtitle: "Development" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="hover:scale-105 bg-gradient-to-b from-[#1877F2cc] to-[#002FC8cc] rounded-xl sm:rounded-2xl p-3 sm:p-5 text-center text-white transition-all duration-300 break-words min-w-0"
                >
                  <div className="flex justify-center mb-2 sm:mb-3">
                    <item.icon className="w-5 h-5 sm:w-7 sm:h-7" />
                  </div>
                  <h3 className="font-semibold text-xs sm:text-sm mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm opacity-90">
                    {item.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
