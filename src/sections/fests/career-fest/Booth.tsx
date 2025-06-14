const BoothSection = () => {
  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto">
        <div className="flex items-center">
          <h1 className="font-bold uppercase text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl">
            Booth <span className="text-[#468BD4]">Layout</span>
          </h1>
          <div className="flex-1 h-1 bg-[#468BD4] ml-4"></div>
        </div>
        <div className="max-w-6xl mx-auto">
          <img
            src="https://ik.imagekit.io/byifopar1n/utilities/booth.png?updatedAt=1749867209766"
            alt="career fest booth layout"
          />
        </div>
      </div>
    </section>
  );
};

export default BoothSection;
