import React from "react";

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center text-center">
      {/* Background Image dengan efek Parallax ringan (bg-fixed opsional, tapi bagus untuk tema alam) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed z-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop')", // Gambar sawah terasering/alam Bali
        }}
      >
        {/* Overlay gradient untuk transisi halus dari gelap ke terang */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-[#f4f1ea]/90"></div>
      </div>

      <div className="relative z-10 text-white px-6 mt-20">
        <p className="text-xs md:text-sm tracking-[0.4em] uppercase mb-6 text-[#f4f1ea] font-medium drop-shadow-md">
          Heart of the Jungle
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 font-medium drop-shadow-lg max-w-4xl mx-auto leading-tight">
          Return to <span className="italic text-[#a66d4f]">Nature</span>
        </h1>
        <p className="font-sans font-light text-base md:text-lg max-w-xl mx-auto text-stone-200 drop-shadow-md">
          A secluded sanctuary where traditional Balinese heritage meets the
          gentle whispers of the tropical forest.
        </p>
      </div>
    </section>
  );
};

export default Hero;
