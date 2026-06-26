import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Story from "./components/Story";
import FeaturedSanctuaries from "./components/FeaturedSanctuaries";
import Facilities from "./components/Facilities";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#f4f1ea]">
      <Navbar />
      <Hero />
      <Story />
      <FeaturedSanctuaries />
      <Facilities />
      <Footer />
    </main>
  );
}
