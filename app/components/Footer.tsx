import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#2d4a22] text-[#f4f1ea] pt-20 pb-10 px-6 md:px-12 border-t-[8px] border-[#a66d4f]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
        {/* Kolom 1: Brand & Deskripsi */}
        <div className="md:col-span-1">
          <Link
            href="/"
            className="font-serif text-3xl font-medium tracking-wide mb-6 inline-block"
          >
            Puri<span className="text-[#a66d4f]">.</span>
          </Link>
          <p className="font-sans font-light text-sm text-[#f4f1ea]/70 leading-relaxed mb-6 pr-4">
            A secluded sanctuary in the cultural heart of Bali, offering a
            return to nature and the gentle whispers of the tropical forest.
          </p>
        </div>

        {/* Kolom 2: Quick Links */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-semibold mb-6 text-[#a66d4f]">
            Explore
          </h4>
          <ul className="space-y-4 font-sans font-light text-sm text-[#f4f1ea]/80">
            <li>
              <Link
                href="/villas"
                className="hover:text-white transition duration-300"
              >
                Our Sanctuaries
              </Link>
            </li>
            <li>
              <Link
                href="/wellness"
                className="hover:text-white transition duration-300"
              >
                Holistic Wellness
              </Link>
            </li>
            <li>
              <Link
                href="/dining"
                className="hover:text-white transition duration-300"
              >
                Authentic Dining
              </Link>
            </li>
            <li>
              <Link
                href="/gallery"
                className="hover:text-white transition duration-300"
              >
                Visual Gallery
              </Link>
            </li>
          </ul>
        </div>

        {/* Kolom 3: Kontak & Lokasi */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-semibold mb-6 text-[#a66d4f]">
            Contact Us
          </h4>
          <ul className="space-y-4 font-sans font-light text-sm text-[#f4f1ea]/80">
            <li>Jl. Raya Suweta, Ubud</li>
            <li>Gianyar, Bali, Indonesia 80571</li>
            <li className="pt-2">
              <a
                href="mailto:discover@purisanctuary.com"
                className="hover:text-white transition duration-300"
              >
                discover@purisanctuary.com
              </a>
            </li>
            <li>
              <a
                href="tel:+6281122334455"
                className="hover:text-white transition duration-300"
              >
                +62 811 2233 4455
              </a>
            </li>
          </ul>
        </div>

        {/* Kolom 4: Newsletter */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-semibold mb-6 text-[#a66d4f]">
            Newsletter
          </h4>
          <p className="font-sans font-light text-sm text-[#f4f1ea]/70 leading-relaxed mb-4">
            Subscribe to receive gentle reminders to pause, along with exclusive
            offers.
          </p>
          <form className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Your email address"
              className="bg-transparent border-b border-[#f4f1ea]/30 py-2 text-sm text-white placeholder:text-[#f4f1ea]/40 focus:outline-none focus:border-[#a66d4f] transition-colors"
            />
            <button
              type="button"
              className="self-start text-[10px] uppercase tracking-widest font-semibold mt-2 hover:text-[#a66d4f] transition duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bagian Bawah: Copyright & Legal */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-[#f4f1ea]/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-sans font-light text-xs text-[#f4f1ea]/50 tracking-wider">
          &copy; 2026 Puri Sanctuary. All rights reserved.
        </p>
        <div className="flex gap-6 font-sans font-light text-xs text-[#f4f1ea]/50 tracking-wider">
          <Link
            href="/privacy"
            className="hover:text-white transition duration-300"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="hover:text-white transition duration-300"
          >
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
