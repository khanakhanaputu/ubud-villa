import React from "react";

export default function Story() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24 relative">
      {/* Teks Deskripsi */}
      <div className="w-full md:w-1/2 space-y-8 z-10">
        <p className="text-[#a66d4f] text-[10px] md:text-xs tracking-[0.3em] uppercase font-bold">
          Our Philosophy
        </p>
        <h2 className="font-serif text-4xl md:text-5xl text-[#2d4a22] leading-tight">
          Embracing the Pace of Nature
        </h2>
        <div className="space-y-4">
          <p className="font-sans text-[#333333] font-light leading-relaxed text-sm md:text-base">
            Located in the cultural heart of Bali, Puri is more than just a
            destination—it is a return to balance. We believe in harmonizing
            with the surrounding environment, drawing inspiration from ancient
            Balinese traditions and the untouched beauty of the jungle.
          </p>
          <p className="font-sans text-[#333333] font-light leading-relaxed text-sm md:text-base">
            Every corner of our sanctuary is intentionally crafted with natural
            teak wood, volcanic stone, and open spaces to let the spiritual
            energy of Ubud flow freely through your living space. Here, time
            slows down, allowing you to reconnect with your inner self.
          </p>
        </div>
        <button className="border-b border-[#2d4a22] pb-1 text-xs uppercase tracking-widest text-[#2d4a22] font-semibold hover:text-[#a66d4f] hover:border-[#a66d4f] transition duration-300">
          Discover Our Roots
        </button>
      </div>

      {/* Gambar Asimetris */}
      <div className="w-full md:w-1/2 relative mt-8 md:mt-0">
        {/* Aksen Kotak Warna Deep Jungle Green di belakang gambar */}
        <div className="absolute inset-0 bg-[#2d4a22] transform translate-x-6 translate-y-6 md:translate-x-10 md:translate-y-10 z-0"></div>
        <img
          src="https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&auto=format&fit=crop"
          alt="Balinese Nature Details"
          className="w-full h-[450px] md:h-[600px] object-cover relative z-10 shadow-xl"
        />
        {/* Aksen Teks Vertikal */}
        <div className="absolute -left-8 md:-left-12 top-1/2 -translate-y-1/2 -rotate-90 origin-center hidden md:block z-20">
          <p className="text-xs tracking-[0.4em] uppercase text-[#a66d4f] font-medium whitespace-nowrap">
            Mind • Body • Spirit
          </p>
        </div>
      </div>
    </section>
  );
}
