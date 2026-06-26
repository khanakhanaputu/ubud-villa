import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function DiningPage() {
  const diningExperiences = [
    {
      id: 1,
      title: "Padi Restaurant",
      subtitle: "FARM-TO-TABLE",
      description:
        "Overlooking our organic gardens and the surrounding rice terraces, Padi offers a vibrant dining experience. Our culinary team harvests fresh herbs and vegetables daily to craft dishes that honor traditional Balinese flavors while embracing modern culinary techniques.",
      image:
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Riverfront Candlelight Dinner",
      subtitle: "INTIMATE DINING",
      description:
        "Celebrate love and life with a bespoke multi-course dinner set on a private wooden deck right by the sacred river. Accompanied by the glow of a hundred candles and the gentle sounds of the forest, this is an unforgettable evening curated just for you.",
      image:
        "https://images.unsplash.com/photo-1675657144361-98ae33e6b6f9?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  const menuHighlights = [
    {
      id: 1,
      dish: "Elevated Mie Ayam",
      desc: "A refined take on the beloved Indonesian classic. Hand-pulled noodles served with organic soy-braised free-range chicken, wild mushrooms, and a rich, slow-simmered aromatic broth.",
    },
    {
      id: 2,
      dish: "Bebek Betutu",
      desc: "Slow-roasted duck marinated in a complex blend of traditional Balinese spices, wrapped in banana leaves, and smoked for hours to achieve profound depth of flavor.",
    },
    {
      id: 3,
      dish: "Jungle Morning Floating Breakfast",
      desc: "Start your day with a beautifully arranged tray of tropical fruits, freshly baked pastries, and artisan coffee, served directly in your private plunge pool.",
    },
  ];

  return (
    <main className="relative min-h-screen bg-[#f4f1ea] font-sans">
      <div className="absolute top-0 w-full h-24 bg-[#2d4a22] z-0"></div>
      <Navbar />

      {/* Header Section */}
      <header className="relative pt-40 pb-20 px-6 max-w-4xl mx-auto text-center z-10">
        <p className="text-xs uppercase tracking-[0.4em] mb-4 text-[#a66d4f] font-bold">
          Taste of the Earth
        </p>
        <h1 className="font-serif text-5xl md:text-6xl text-[#2d4a22] mb-8 leading-tight">
          Authentic Gastronomy
        </h1>
        <p className="font-light text-[#333333] leading-relaxed text-sm md:text-base max-w-2xl mx-auto">
          Every meal at Puri is a celebration of the island's rich agricultural
          heritage. We source the finest local ingredients to nourish your body
          and delight your palate.
        </p>
      </header>

      {/* Main Experiences */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-24 space-y-24">
        {diningExperiences.map((exp, index) => (
          <div
            key={exp.id}
            className={`flex flex-col ${index % 2 !== 0 ? "md:flex-row-reverse" : "md:flex-row"} gap-12 md:gap-16 items-center`}
          >
            <div className="w-full md:w-1/2">
              <img
                src={exp.image}
                alt={exp.title}
                className="w-full aspect-[4/3] object-cover shadow-lg"
              />
            </div>
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#a66d4f] font-bold mb-4">
                {exp.subtitle}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-[#2d4a22] mb-6">
                {exp.title}
              </h2>
              <p className="font-light text-[#333333] leading-relaxed text-sm md:text-base mb-8">
                {exp.description}
              </p>
              <button className="self-start border border-[#2d4a22] px-6 py-2 text-xs uppercase tracking-widest text-[#2d4a22] font-semibold hover:bg-[#2d4a22] hover:text-[#f4f1ea] transition duration-300">
                Reserve a Table
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Menu Highlights (Grid) */}
      <section className="bg-[#2d4a22] py-24 px-6 md:px-12 text-[#f4f1ea]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl mb-4">
              Culinary Signatures
            </h2>
            <div className="w-16 h-[1px] bg-[#a66d4f] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {menuHighlights.map((menu) => (
              <div key={menu.id} className="text-center group cursor-pointer">
                <div className="w-full h-1 bg-[#a66d4f] transform scale-x-0 group-hover:scale-x-100 transition duration-500 mb-6 origin-left"></div>
                <h3 className="font-serif text-xl md:text-2xl mb-4 text-[#e8e4d9]">
                  {menu.dish}
                </h3>
                <p className="font-sans font-light text-sm text-[#f4f1ea]/70 leading-relaxed">
                  {menu.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
