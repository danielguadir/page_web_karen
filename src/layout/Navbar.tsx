"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button, Svg } from "@/components";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const phoneNumber = "573157610282";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hola Karen! Quisiera consultar disponibilidad y agendar una cita.")}`;

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Servicios", href: "#servicios" },
    { name: "Galería", href: "#galeria" },
    { name: "Sobre Mí", href: "#sobre-mi" },
    { name: "Destacados", href: "#promociones" },
    { name: "Contacto", href: "#contacto" },
  ];

  return (
    <nav className="bg-white/85 backdrop-blur-lg border-b border-[#E85D9E]/10 sticky top-0 z-50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo & Branding */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <div className="absolute inset-0 bg-[#E85D9E]/15 rounded-xl blur-md group-hover:bg-[#E85D9E]/25 transition-all duration-500"></div>
                <div className="relative w-full h-full p-1 bg-white rounded-xl border border-[#E85D9E]/10 shadow-sm transition-all duration-300 transform group-hover:rotate-6">
                  <img
                    src="/images/karen/unas.png"
                    alt="Karen Villota"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-lg font-black font-serif text-gray-800 tracking-tight leading-none group-hover:text-[#E85D9E] transition-colors uppercase">
                  Karen <span className="text-[#E85D9E]">Villota</span>
                </span>
                <span className="text-[9px] text-[#C9A227] font-bold uppercase tracking-widest mt-1">
                  Beauty & Estética
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu links & CTA */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-[#E85D9E] font-semibold transition-colors text-xs uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            
            {/* Quick booking CTA */}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="ml-2">
              <Button
                nameBtn="Agendar"
                variant="contained"
                icon="whatsapp"
                iconPosition="left"
                iconSize="16px"
                className="px-5 py-2.5 text-xs rounded-full shadow-md font-semibold transform hover:scale-105"
              />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-600 hover:text-[#E85D9E] focus:outline-none"
              aria-label="Abrir menú"
            >
              <Svg icon={isOpen ? "cancel" : "menu"} fontSize="24px" />
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-[#E85D9E]/10 shadow-2xl absolute w-full left-0 animate-fade-down animate-duration-300">
          <div className="px-3 pt-2 pb-5 space-y-2 sm:px-4 flex flex-col text-left">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-600 hover:text-[#E85D9E] hover:bg-[#FFF7FA] transition-all"
              >
                {link.name}
              </a>
            ))}
            
            {/* Mobile CTA */}
            <div className="px-3 pt-4 border-t border-gray-100">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
              >
                <Button
                  nameBtn="Agendar Cita en Línea"
                  variant="contained"
                  icon="whatsapp"
                  iconPosition="left"
                  iconSize="18px"
                  className="w-full py-3.5 rounded-full text-xs font-bold shadow-md"
                />
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
