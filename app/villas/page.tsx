import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function SanctuariesPage() {
  const villas = [
    {
      id: 1,
      name: "Jungle Pool Pavilion",
      size: "120 sqm",
      capacity: "2 Adults",
      view: "Valley & Canopy",
      description:
        "Tucked away in the dense foliage, this pavilion offers absolute privacy. The highlight is the infinity plunge pool that seemingly drops off into the jungle valley. Featuring a king-size bed wrapped in mosquito netting, a semi-outdoor bathroom carved from natural stone, and a spacious wooden deck for your morning yoga or meditation.",
      features: [
        "Private Infinity Plunge Pool",
        "Semi-Outdoor Stone Bathtub",
        "Spacious Sun Deck with Loungers",
        "King Size Bed with Premium Linens",
        "Traditional Balinese Architecture",
      ],
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&auto=format&fit=crop",
      price: "Rp 4.500.000 / night",
    },
    {
      id: 2,
      name: "Riverfront Teak Suite",
      size: "180 sqm",
      capacity: "4 Adults",
      view: "Sacred River",
      description:
        "Designed for families or couples seeking extra space, this suite is constructed entirely from reclaimed teak wood. Positioned mere steps from the sacred river, the gentle sound of flowing water becomes the soundtrack of your stay. Includes a dedicated living area, two en-suite bedrooms, and a private dining pavilion.",
      features: [
        "Two En-Suite Bedrooms",
        "Private Dining Pavilion",
        "Direct River Access",
        "Dedicated Living Area",
        "Complimentary Daily Minibar",
      ],
      image:
        "https://images.unsplash.com/photo-1675657144361-98ae33e6b6f9?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      price: "Rp 6.800.000 / night",
    },
    {
      id: 3,
      name: "The Canopy Treehouse",
      size: "95 sqm",
      capacity: "2 Adults",
      view: "Rice Terraces",
      description:
        "Elevate your perspective in our multi-level eco-treehouse. Designed to exist in perfect harmony with the environment, this unique sanctuary offers panoramic sunrise views over the rice terraces. The upper level houses the master bedroom, while the lower deck features an outdoor shower and a cozy reading nook.",
      features: [
        "Elevated Panoramic Views",
        "Eco-Friendly Sustainable Design",
        "Outdoor Rainfall Shower",
        "Cozy Reading Nook",
        "Smart Home Integration",
      ],
      image:
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1200&auto=format&fit=crop",
      price: "Rp 5.200.000 / night",
    },
  ];

  return (
    <main className="relative min-h-screen bg-[#f4f1ea] font-sans">
      <div className="absolute top-0 w-full h-24 bg-[#2d4a22] z-0"></div>
      <Navbar />

      {/* Header Section */}
      <header className="relative pt-40 pb-20 px-6 max-w-4xl mx-auto text-center z-10">
        <p className="text-xs uppercase tracking-[0.4em] mb-4 text-[#a66d4f] font-bold">
          Rest & Restore
        </p>
        <h1 className="font-serif text-5xl md:text-6xl text-[#2d4a22] mb-8 leading-tight">
          Our Sanctuaries
        </h1>
        <p className="font-light text-[#333333] leading-relaxed text-sm md:text-base max-w-2xl mx-auto">
          Intentionally designed to blur the lines between indoors and outdoors,
          our spaces invite the healing energy of Ubud into your living
          experience.
        </p>
      </header>

      {/* Villas List Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-32 space-y-32">
        {villas.map((villa, index) => (
          <div
            key={villa.id}
            className={`flex flex-col ${index % 2 !== 0 ? "md:flex-row-reverse" : "md:flex-row"} gap-12 md:gap-20 items-center`}
          >
            {/* Image Column */}
            <div className="w-full md:w-1/2 relative group cursor-pointer">
              {/* Decorative accent behind the image */}
              <div
                className={`absolute inset-0 bg-[#2d4a22]/10 transform ${index % 2 !== 0 ? "-translate-x-6" : "translate-x-6"} translate-y-6 z-0 transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4`}
              ></div>
              <img
                src={villa.image}
                alt={villa.name}
                className="w-full aspect-[4/5] object-cover relative z-10 shadow-lg"
              />
            </div>

            {/* Content Column */}
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <h2 className="font-serif text-4xl text-[#2d4a22] mb-4">
                {villa.name}
              </h2>

              {/* Quick Specs */}
              <div className="flex flex-wrap gap-4 mb-8">
                <span className="text-[10px] uppercase tracking-widest text-[#2d4a22] font-semibold border border-[#2d4a22]/20 px-3 py-1">
                  {villa.size}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#2d4a22] font-semibold border border-[#2d4a22]/20 px-3 py-1">
                  {villa.capacity}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#2d4a22] font-semibold border border-[#2d4a22]/20 px-3 py-1">
                  {villa.view}
                </span>
              </div>

              <p className="font-light text-[#333333] leading-relaxed text-sm md:text-base mb-8">
                {villa.description}
              </p>

              {/* Features List */}
              <ul className="mb-10 text-sm font-light text-[#333333] space-y-3">
                {villa.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#a66d4f] mr-4"></span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Price & Action */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-6 border-t border-[#2d4a22]/20 mt-auto">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-[#a66d4f] font-bold mb-1">
                    Starting Rate
                  </span>
                  <span className="font-serif text-xl text-[#2d4a22]">
                    {villa.price}
                  </span>
                </div>
                <button className="sm:ml-auto bg-[#2d4a22] text-[#f4f1ea] px-8 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-[#a66d4f] transition duration-300">
                  Check Availability
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      <Footer />
    </main>
  );
}
