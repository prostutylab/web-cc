"use client";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-b from-[#0059D5] to-[#fff] text-white">
      {/* Heading */}
      {/* <h1 className="text-center font-extrabold leading-tight text-[clamp(2rem,6vw,5rem)]">
        Empowering <br /> The Future Leaders
      </h1> */}
      <div>
        <img src="/img.png" alt="" />
      </div>

      {/* <div className="relative w-full">
        <img
          src="https://ik.imagekit.io/byifopar1n/utilities/cc-panel.png?updatedAt=1749867579268"
          alt="career club panel"
          className="w-full z-20 h-auto -mt-6 sm:-mt-8 object-cover opacity-65 mix-blend-luminosity"
        />

        {/* Cloud Image - should be behind, so lower z-index */}
      {/* <div className="absolute mix-blend-screen pointer-events-none -top-40 right-8 ">
          <img src={"/cloud.png"} alt="cloud image" className="opacity-50" />
        </div> */}

      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fff] opacity-50"></div>
      </div> */}
    </section>
  );
}
