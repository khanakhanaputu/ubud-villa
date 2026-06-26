"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
        isScrolled || isMobileMenuOpen
          ? "bg-[#f4f1ea] shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="px-6 md:px-12 flex justify-between items-center max-w-7xl mx-auto">
        <Link
          href="/"
          className={`font-serif text-3xl font-medium tracking-wide z-50 relative transition-colors duration-300 ${
            isScrolled || isMobileMenuOpen ? "text-[#2d4a22]" : "text-white"
          }`}
        >
          Puri<span className="text-[#a66d4f]">.</span>
        </Link>

        <div
          className={`hidden lg:flex space-x-10 text-sm font-medium tracking-widest uppercase transition-colors duration-300 ${
            isScrolled ? "text-[#333333]" : "text-white"
          }`}
        >
          <Link
            href="/villas"
            className="hover:text-[#a66d4f] transition duration-300"
          >
            Sanctuaries
          </Link>
          <Link
            href="/wellness"
            className="hover:text-[#a66d4f] transition duration-300"
          >
            Wellness
          </Link>
          <Link
            href="/dining"
            className="hover:text-[#a66d4f] transition duration-300"
          >
            Dining
          </Link>
          <Link
            href="/gallery"
            className="hover:text-[#a66d4f] transition duration-300"
          >
            Gallery
          </Link>
        </div>

        <div className="hidden lg:block">
          <Link
            href="/contact"
            className={`px-8 py-3 text-xs uppercase tracking-widest font-semibold transition duration-300 ${
              isScrolled
                ? "bg-[#2d4a22] text-white hover:bg-[#1f3317]"
                : "bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-[#2d4a22]"
            }`}
          >
            Reserve
          </Link>
        </div>

        <button
          className={`lg:hidden z-50 relative focus:outline-none transition-colors duration-300 ${
            isScrolled || isMobileMenuOpen ? "text-[#2d4a22]" : "text-white"
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      <div
        className={`absolute top-0 left-0 w-full bg-[#f4f1ea] flex flex-col items-center justify-center space-y-8 h-screen transition-all duration-500 ease-in-out lg:hidden ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <Link
          href="/"
          onClick={() => setIsMobileMenuOpen(false)}
          className="font-serif text-2xl text-[#2d4a22] hover:text-[#a66d4f] transition duration-300"
        >
          Home
        </Link>
        <Link
          href="/villas"
          onClick={() => setIsMobileMenuOpen(false)}
          className="font-serif text-2xl text-[#2d4a22] hover:text-[#a66d4f] transition duration-300"
        >
          Sanctuaries
        </Link>
        <Link
          href="/wellness"
          onClick={() => setIsMobileMenuOpen(false)}
          className="font-serif text-2xl text-[#2d4a22] hover:text-[#a66d4f] transition duration-300"
        >
          Wellness
        </Link>
        <Link
          href="/dining"
          onClick={() => setIsMobileMenuOpen(false)}
          className="font-serif text-2xl text-[#2d4a22] hover:text-[#a66d4f] transition duration-300"
        >
          Dining
        </Link>
        <Link
          href="/gallery"
          onClick={() => setIsMobileMenuOpen(false)}
          className="font-serif text-2xl text-[#2d4a22] hover:text-[#a66d4f] transition duration-300"
        >
          Gallery
        </Link>

        <Link
          href="/contact"
          onClick={() => setIsMobileMenuOpen(false)}
          className="bg-[#2d4a22] text-white px-10 py-4 text-sm uppercase tracking-widest hover:bg-[#1f3317] transition duration-300 mt-6"
        >
          Reserve Now
        </Link>
      </div>
    </nav>
  );
}
