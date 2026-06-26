import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactPage() {
  const faqs = [
    {
      id: 1,
      question: "What are the check-in and check-out times?",
      answer:
        "Standard check-in time is at 2:00 PM, and check-out is at 12:00 PM. We are happy to accommodate early arrivals or late departures subject to availability.",
    },
    {
      id: 2,
      question: "Is airport transfer included?",
      answer:
        "We provide complimentary airport transfers for stays of three nights or more. For shorter stays, we can easily arrange private transport for an additional fee.",
    },
    {
      id: 3,
      question: "Are your sanctuaries suitable for children?",
      answer:
        "To preserve the tranquil atmosphere and deep sense of peace for all our guests, our sanctuary is designed exclusively for adults and guests aged 15 and above.",
    },
    {
      id: 4,
      question: "Do you offer vegan or gluten-free dining options?",
      answer:
        "Absolutely. Our culinary team at Padi Restaurant is highly skilled in crafting bespoke menus that cater to various dietary preferences, using fresh ingredients from our garden.",
    },
  ];

  return (
    <main className="relative min-h-screen bg-[#f4f1ea] font-sans">
      <div className="absolute top-0 w-full h-24 bg-[#2d4a22] z-0"></div>
      <Navbar />

      <header className="relative pt-40 pb-16 px-6 max-w-4xl mx-auto text-center z-10">
        <p className="text-xs uppercase tracking-[0.4em] mb-4 text-[#a66d4f] font-bold">
          Connect With Us
        </p>
        <h1 className="font-serif text-5xl md:text-6xl text-[#2d4a22] mb-6 leading-tight">
          Begin Your Journey
        </h1>
        <p className="font-light text-[#333333] leading-relaxed text-sm md:text-base max-w-2xl mx-auto">
          Whether you are looking to secure a reservation, inquire about our
          wellness programs, or simply say hello, our dedicated team is here to
          assist you.
        </p>
      </header>

      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Information & Form */}
          <div className="flex flex-col justify-center">
            <h2 className="font-serif text-3xl text-[#2d4a22] mb-8">
              Reach Out
            </h2>

            <div className="space-y-8 mb-12">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[#a66d4f] font-bold mb-2">
                  The Sanctuary
                </p>
                <p className="font-light text-[#333333] leading-relaxed">
                  Jl. Raya Suweta, Ubud
                  <br />
                  Gianyar, Bali, Indonesia 80571
                </p>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-widest text-[#a66d4f] font-bold mb-2">
                  Reservations
                </p>
                <p className="font-light text-[#333333]">
                  discover@purisanctuary.com
                </p>
                <p className="font-light text-[#333333]">+62 811 2233 4455</p>
              </div>
            </div>

            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase tracking-widest text-[#333333] font-semibold mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="border-b border-[#2d4a22]/30 py-2 bg-transparent outline-none focus:border-[#a66d4f] transition-colors text-[#2d4a22]"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase tracking-widest text-[#333333] font-semibold mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="border-b border-[#2d4a22]/30 py-2 bg-transparent outline-none focus:border-[#a66d4f] transition-colors text-[#2d4a22]"
                  />
                </div>
              </div>

              <div className="flex flex-col">
                <label className="text-[10px] uppercase tracking-widest text-[#333333] font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="border-b border-[#2d4a22]/30 py-2 bg-transparent outline-none focus:border-[#a66d4f] transition-colors text-[#2d4a22]"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-[10px] uppercase tracking-widest text-[#333333] font-semibold mb-2">
                  Message or Inquiry
                </label>
                <textarea
                  rows={4}
                  className="border-b border-[#2d4a22]/30 py-2 bg-transparent outline-none focus:border-[#a66d4f] transition-colors resize-none text-[#2d4a22]"
                ></textarea>
              </div>

              <button
                type="button"
                className="bg-[#2d4a22] text-[#f4f1ea] px-10 py-4 uppercase tracking-widest text-xs font-semibold hover:bg-[#a66d4f] transition duration-300 mt-4"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Map Section */}
          <div className="w-full h-[500px] lg:h-auto bg-[#e8e4d9] p-2 border border-[#2d4a22]/10 relative group">
            {/* Decorative element */}
            <div className="absolute -inset-2 border border-[#a66d4f]/30 -z-10 transform scale-95 group-hover:scale-100 transition duration-500"></div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126265.41913958043!2d115.22879576402772!3d-8.435791307611488!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd2170ba26e3c51%3A0xcb1eb1b50de4cbaf!2sGianyar%2C%20Bali!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition duration-700"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-24 px-6 md:px-12 border-t border-[#2d4a22]/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-[#2d4a22] mb-4">
              Frequent Inquiries
            </h2>
            <div className="w-16 h-[1px] bg-[#a66d4f] mx-auto"></div>
          </div>

          <div className="space-y-8">
            {faqs.map((faq) => (
              <div key={faq.id} className="border-b border-[#2d4a22]/10 pb-8">
                <h3 className="font-serif text-xl text-[#2d4a22] mb-3">
                  {faq.question}
                </h3>
                <p className="font-light text-[#333333] text-sm leading-relaxed">
                  {faq.answer}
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
