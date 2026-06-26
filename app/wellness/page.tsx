import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function WellnessPage() {
  const wellnessOfferings = [
    {
      id: 1,
      title: "The Jungle Spa",
      subtitle: "TRADITIONAL HEALING",
      description:
        "Immerse yourself in centuries-old Balinese healing traditions. Our open-air spa pavilions sit right above the sacred river, where expert local therapists use organic, hand-crafted botanical oils to release tension and restore your body's natural flow.",
      image:
        "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&auto=format&fit=crop",
      reverse: false,
    },
    {
      id: 2,
      title: "Yoga & Meditation",
      subtitle: "MINDFUL MOVEMENT",
      description:
        "Greet the morning sun at our bamboo yoga pavilion overlooking the lush canopy. We offer complimentary morning Vinyasa flow and guided meditation sessions, suitable for all levels, designed to ground your spirit and clear your mind.",
      image:
        "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=1200&auto=format&fit=crop",
      reverse: true,
    },
    {
      id: 3,
      title: "Water Purification (Melukat)",
      subtitle: "SPIRITUAL CLEANSING",
      description:
        "Experience a deeply authentic Balinese spiritual journey. Guided by a local priest, this sacred water blessing ritual helps to cleanse the mind and soul from negative energies, leaving you with a profound sense of peace and renewal.",
      image:
        "https://images.unsplash.com/photo-1512591290618-904e04936827?w=1200&auto=format&fit=crop",
      reverse: false,
    },
  ];

  return (
    <main className="relative min-h-screen bg-[#f4f1ea] font-sans">
      <div className="absolute top-0 w-full h-24 bg-[#2d4a22] z-0"></div>
      <Navbar />

      {/* Hero Section */}
      <header className="relative pt-40 pb-24 px-6 max-w-4xl mx-auto text-center z-10">
        <p className="text-xs uppercase tracking-[0.4em] mb-4 text-[#a66d4f] font-bold">
          Mind, Body, Spirit
        </p>
        <h1 className="font-serif text-5xl md:text-6xl text-[#2d4a22] mb-8 leading-tight">
          Holistic Wellness
        </h1>
        <p className="font-light text-[#333333] leading-relaxed text-sm md:text-base max-w-2xl mx-auto">
          Surrender to the slow pace of nature. Our wellness philosophy is
          deeply rooted in the ancient wisdom of Bali, offering a sanctuary for
          you to pause, breathe, and reconnect with your inner self.
        </p>
      </header>

      {/* Wellness Offerings */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-32 space-y-24 md:space-y-32">
        {wellnessOfferings.map((item, index) => (
          <div
            key={item.id}
            className={`flex flex-col ${item.reverse ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-12 md:gap-20`}
          >
            <div className="w-full md:w-1/2 relative group">
              <div className="overflow-hidden rounded-t-full">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition duration-700 ease-in-out"
                />
              </div>
              {/* Decorative arch background */}
              <div className="absolute -inset-4 border border-[#2d4a22]/20 rounded-t-full -z-10 transform scale-95 group-hover:scale-100 transition duration-700"></div>
            </div>

            <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#a66d4f] font-bold mb-4">
                {item.subtitle}
              </p>
              <h2 className="font-serif text-4xl text-[#2d4a22] mb-6">
                {item.title}
              </h2>
              <p className="font-light text-[#333333] leading-relaxed text-sm md:text-base mb-8">
                {item.description}
              </p>
              <button className="md:self-start border-b border-[#2d4a22] pb-1 text-xs uppercase tracking-widest text-[#2d4a22] font-semibold hover:text-[#a66d4f] hover:border-[#a66d4f] transition duration-300">
                Book Treatment
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Quote/Banner Section */}
      <section className="bg-[#2d4a22] py-24 px-6 md:px-12 text-center text-[#f4f1ea] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1920&auto=format&fit=crop')] bg-cover bg-center bg-fixed"></div>
        <div className="max-w-3xl mx-auto relative z-10">
          <p className="font-serif text-3xl md:text-4xl italic leading-relaxed mb-8">
            "In the stillness of the jungle, we find the answers we have been
            searching for."
          </p>
          <div className="w-12 h-[1px] bg-[#a66d4f] mx-auto"></div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
