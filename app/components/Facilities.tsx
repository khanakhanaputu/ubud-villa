import React from "react";

export default function Facilities() {
  const facilities = [
    {
      id: 1,
      category: "HOLISTIC WELLNESS",
      title: "The Jungle Spa",
      description:
        "Surrendered to the sounds of the sacred river, our open-air spa pavilions offer traditional Balinese healing treatments. Let our expert therapists guide you through a journey of physical and spiritual restoration using organic, locally-sourced botanicals.",
      image:
        "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1000&auto=format&fit=crop",
      reverse: false,
    },
    {
      id: 2,
      category: "AUTHENTIC GASTRONOMY",
      title: "Culinary Roots",
      description:
        "Experience a refined approach to Indonesian heritage. Our kitchen celebrates authentic flavors, offering everything from a beautifully crafted, elevated bowl of Mie Ayam to grand Balinese feasts, all prepared with fresh ingredients harvested from our surrounding gardens.",
      image:
        "https://images.unsplash.com/photo-1675657144361-98ae33e6b6f9?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      reverse: true,
    },
    {
      id: 3,
      category: "LOCAL EXPLORATION",
      title: "Guided Nature Treks",
      description:
        "Step beyond the villa walls and breathe in the crisp morning air. Join our guided treks through lush rice terraces and serene paths reminiscent of the untouched beauty of Agrowisata Munduk Nangka, connecting you deeply with the island's agricultural soul.",
      image:
        "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1000&auto=format&fit=crop",
      reverse: false,
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <p className="text-[#a66d4f] text-[10px] md:text-xs tracking-[0.3em] uppercase font-bold mb-4">
            Curated Experiences
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#2d4a22]">
            Nourish the Soul
          </h2>
        </div>

        <div className="space-y-24 md:space-y-32">
          {facilities.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col ${item.reverse ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-10 md:gap-16`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[#2d4a22]/20 group-hover:bg-transparent transition duration-500 z-10"></div>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition duration-700 ease-out"
                  />
                </div>
              </div>

              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#a66d4f] font-semibold mb-3">
                  {item.category}
                </p>
                <h3 className="font-serif text-3xl md:text-4xl text-[#2d4a22] mb-6">
                  {item.title}
                </h3>
                <p className="font-sans text-[#333333] font-light text-sm md:text-base leading-relaxed mb-8">
                  {item.description}
                </p>
                <button className="self-start text-xs uppercase tracking-widest text-[#2d4a22] font-semibold flex items-center gap-2 hover:text-[#a66d4f] transition duration-300">
                  Discover More <span className="text-lg leading-none">⟶</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
