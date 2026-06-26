import React from "react";

export default function FeaturedSanctuaries() {
  const sanctuaries = [
    {
      id: 1,
      name: "Jungle Pool Pavilion",
      description:
        "Nestled deep within the forest canopy, this pavilion features a private infinity plunge pool and an open-air living space that blends seamlessly with nature.",
      specs: ["1 Bedroom", "Plunge Pool", "Valley View"],
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop",
      price: "From Rp 4.500.000",
    },
    {
      id: 2,
      name: "Riverfront Teak Suite",
      description:
        "Crafted entirely from reclaimed teak wood, this spacious suite sits right by the sacred river, offering soothing sounds of flowing water and ultimate privacy.",
      specs: ["2 Bedrooms", "Bathtub", "River View"],
      image:
        "https://images.unsplash.com/photo-1675657144361-98ae33e6b6f9?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      price: "From Rp 6.800.000",
    },
    {
      id: 3,
      name: "The Canopy Treehouse",
      description:
        "Elevate your stay in this multi-level eco-treehouse. Enjoy panoramic sunrise views over the rice terraces and a unique semi-outdoor bathroom experience.",
      specs: ["1 Bedroom", "Outdoor Shower", "Rice Terrace View"],
      image:
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&auto=format&fit=crop",
      price: "From Rp 5.200.000",
    },
  ];

  return (
    <section className="py-24 bg-[#f4f1ea] px-6 md:px-12 border-t border-[#2d4a22]/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <p className="text-[#a66d4f] text-[10px] md:text-xs tracking-[0.3em] uppercase font-bold mb-4">
              Our Sanctuaries
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#2d4a22]">
              Spaces for Stillness
            </h2>
          </div>
          <button className="border border-[#2d4a22] px-8 py-3 text-xs uppercase tracking-widest font-semibold text-[#2d4a22] hover:bg-[#2d4a22] hover:text-[#f4f1ea] transition duration-300 whitespace-nowrap">
            View All Villas
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {sanctuaries.map((villa) => (
            <div key={villa.id} className="group cursor-pointer">
              <div className="overflow-hidden mb-6 relative border border-transparent group-hover:border-[#a66d4f] transition-all duration-500">
                <img
                  src={villa.image}
                  alt={villa.name}
                  className="w-full h-[400px] object-cover group-hover:scale-105 transition duration-700 ease-in-out"
                />
                <div className="absolute top-4 left-4 bg-[#f4f1ea]/90 backdrop-blur-sm px-3 py-1 text-[10px] font-bold tracking-widest uppercase text-[#2d4a22]">
                  {villa.specs[2]}
                </div>
              </div>

              <h3 className="font-serif text-2xl text-[#2d4a22] mb-3 group-hover:text-[#a66d4f] transition duration-300">
                {villa.name}
              </h3>

              <p className="font-sans text-[#333333] font-light text-sm leading-relaxed mb-5 line-clamp-3">
                {villa.description}
              </p>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-[10px] text-[#2d4a22] uppercase tracking-widest font-semibold bg-[#2d4a22]/10 px-2 py-1">
                  {villa.specs[0]}
                </span>
                <span className="text-[10px] text-[#2d4a22] uppercase tracking-widest font-semibold bg-[#2d4a22]/10 px-2 py-1">
                  {villa.specs[1]}
                </span>
              </div>

              <div className="flex justify-between items-center pt-5 border-t border-[#2d4a22]/20">
                <span className="font-sans text-sm text-[#333333]">
                  {villa.price}
                </span>
                <span className="text-sm text-[#a66d4f] transform group-hover:translate-x-2 transition duration-300">
                  Explore ⟶
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
