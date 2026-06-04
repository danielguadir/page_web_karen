"use client";

import React from "react";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import About from "../components/About";
import Promotions from "../components/Promotions";
import Contact from "../components/Contact";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Services Section */}
      <Services />

      {/* Gallery Section */}
      <Gallery />

      {/* About Section */}
      <About />

      {/* Promotions Section */}
      <Promotions />

      {/* Contact & Map Section */}
      <Contact />
    </div>
  );
}
