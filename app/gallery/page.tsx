import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function GalleryPage() {
  const images = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&auto=format&fit=crop",
      alt: "Morning at the Jungle Pool Pavilion",
      className: "md:col-span-2 md:row-span-2",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&auto=format&fit=crop",
      alt: "Lush Tropical Pathways",
      className: "col-span-1 row-span-1",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&auto=format&fit=crop",
      alt: "Balinese Stone Architecture Details",
      className: "col-span-1 row-span-1",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1675657144361-98ae33e6b6f9?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Riverfront Suite Interior",
      className: "md:col-span-2 row-span-1",
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop",
      alt: "Natural Stone Semi-Outdoor Bathroom",
      className: "col-span-1 row-span-2",
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&auto=format&fit=crop",
      alt: "Rice Terraces & Agrowisata Trails",
      className: "col-span-1 row-span-1",
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&auto=format&fit=crop",
      alt: "The Jungle Spa Sanctuary",
      className: "col-span-1 row-span-1",
    },
  ];

  return (
    <main className="relative min-h-screen bg-[#f4f1ea] font-sans">
      <div className="absolute top-0 w-full h-24 bg-[#2d4a22] z-0"></div>
      <Navbar />

      <header className="relative pt-40 pb-16 px-6 max-w-4xl mx-auto text-center z-10">
        <p className="text-xs uppercase tracking-[0.4em] mb-4 text-[#a66d4f] font-bold">
          Visual Journey
        </p>
        <h1 className="font-serif text-5xl md:text-6xl text-[#2d4a22] mb-6 leading-tight">
          The Gallery
        </h1>
        <p className="font-light text-[#333333] leading-relaxed text-sm md:text-base max-w-2xl mx-auto">
          A glimpse into the serene beauty, intricate craftsmanship, and
          unforgettable moments that await you at our sanctuary.
        </p>
      </header>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[250px] md:auto-rows-[300px]">
          {images.map((item) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden bg-[#2d4a22]/10 ${item.className}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#2d4a22]/0 group-hover:bg-[#2d4a22]/40 transition duration-500 flex items-end p-6">
                <p className="text-[#f4f1ea] opacity-0 group-hover:opacity-100 transition duration-500 translate-y-4 group-hover:translate-y-0 font-sans font-light tracking-wide text-sm drop-shadow-md">
                  {item.alt}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-16">
          <button className="border border-[#2d4a22] text-[#2d4a22] px-10 py-3 uppercase tracking-widest text-xs font-semibold hover:bg-[#2d4a22] hover:text-[#f4f1ea] transition duration-300">
            Load More Moments
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
