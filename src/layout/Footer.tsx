"use client";

import React from "react";
import Link from "next/link";
import { Svg } from "@/components";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const phoneNumber = "573157610282";
  const formattedPhone = "+57 315 761 0282";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hola Karen! Quisiera agendar una cita contigo.")}`;
  const instagramUrl = "https://www.instagram.com/karen_villota22/";
  const facebookUrl = "https://www.facebook.com/profile.php?id=100057616532473";

  return (
    <footer className="bg-white border-t border-[#E85D9E]/10 text-gray-500 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 lg:gap-12 text-left">
          
          {/* Brand & Socials section */}
          <div className="col-span-1 flex flex-col gap-5 text-left">
            <Link href="/" className="flex items-center gap-3 group mb-2">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <div className="absolute inset-0 bg-[#E85D9E]/10 rounded-xl blur-md group-hover:bg-[#E85D9E]/20 transition-all duration-500"></div>
                <div className="relative w-full h-full p-0.5 bg-white rounded-xl border border-[#E85D9E]/10 shadow-sm transition-all duration-300">
                  <img
                    src="/images/karen/unas.png"
                    alt="Karen Villota Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-base font-black font-serif text-gray-800 tracking-tight leading-none uppercase">
                  Karen <span className="text-[#E85D9E]">Villota</span>
                </span>
                <span className="text-[9px] text-[#C9A227] font-bold uppercase tracking-widest mt-1">
                  Beauty & Estética
                </span>
              </div>
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              Realzamos tu estilo natural con diseños exclusivos de uñas, maquillaje profesional, tratamientos capilares orgánicos y servicios estéticos detallistas en Cumbal e Ipiales.
            </p>
            <div className="flex gap-3.5 mt-2">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-[#FFF7FA] hover:bg-[#E85D9E]/10 rounded-full flex items-center justify-center transition-all border border-[#E85D9E]/10 text-[#E85D9E]"
                aria-label="Instagram de Karen Villota"
              >
                <Svg icon="star" fontSize="16px" color="#E85D9E" />
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-[#FFF7FA] hover:bg-[#E85D9E]/10 rounded-full flex items-center justify-center transition-all border border-[#E85D9E]/10 text-[#E85D9E]"
                aria-label="Facebook de Karen Villota"
              >
                <Svg icon="check" fontSize="16px" color="#E85D9E" />
              </a>
            </div>
          </div>

          {/* Quick Anchor Links */}
          <div>
            <h3 className="text-gray-800 font-bold mb-6 uppercase tracking-wider text-xs font-serif">
              Explorar
            </h3>
            <ul className="space-y-3.5 text-xs font-semibold">
              <li>
                <a href="#inicio" className="hover:text-[#E85D9E] transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-[#E85D9E] transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-[#E85D9E] transition-colors">
                  Portafolio Trabajos
                </a>
              </li>
              <li>
                <a href="#sobre-mi" className="hover:text-[#E85D9E] transition-colors">
                  Sobre Mí
                </a>
              </li>
              <li>
                <a href="#promociones" className="hover:text-[#E85D9E] transition-colors">
                  Promociones del Mes
                </a>
              </li>
            </ul>
          </div>

          {/* Core Specialties */}
          <div>
            <h3 className="text-gray-800 font-bold mb-6 uppercase tracking-wider text-xs font-serif">
              Especialidades
            </h3>
            <ul className="space-y-3.5 text-xs text-gray-400 font-light">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227] flex-shrink-0"></span>
                Uñas Acrílicas & Soft Gel
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227] flex-shrink-0"></span>
                Alisados Orgánicos Premium
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227] flex-shrink-0"></span>
                Hidratación Botox Capilar
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227] flex-shrink-0"></span>
                Maquillaje Social & Temático
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227] flex-shrink-0"></span>
                Lifting de Pestañas & Cejas Henna
              </li>
            </ul>
          </div>

          {/* Contact and Schedules */}
          <div>
            <h3 className="text-gray-800 font-bold mb-6 uppercase tracking-wider text-xs font-serif">
              Contacto Directo
            </h3>
            <div className="space-y-4 text-xs">
              <div className="flex items-center gap-3 font-bold text-gray-800 group">
                <Svg icon="whatsapp" fontSize="18px" color="#25D366" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E85D9E] transition-colors"
                >
                  {formattedPhone}
                </a>
              </div>
              <div className="flex items-start gap-3 text-gray-400 font-light leading-relaxed">
                <Svg icon="location" fontSize="16px" color="#C9A227" className="mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-700">Cumbal, Nariño</p>
                  <p className="text-[10px]">Atención en punto de belleza</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-gray-400 font-light leading-relaxed">
                <Svg icon="location" fontSize="16px" color="#C9A227" className="mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-700">Ipiales, Nariño</p>
                  <p className="text-[10px]">Servicios a domicilio previo agendamiento</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-400 font-light border-t border-gray-100 pt-3.5 mt-2">
                <Svg icon="cog" fontSize="16px" color="#E85D9E" />
                <span>Lun-Sáb: 8am-7pm | Dom: Previa cita</span>
              </div>
            </div>
          </div>

        </div>

        {/* Legal copyright footer */}
        <div className="border-t border-gray-100 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-400 uppercase tracking-widest font-bold font-serif text-center md:text-left">
          <p>© {currentYear} KAREN VILLOTA BEAUTY. TODOS LOS DERECHOS RESERVADOS.</p>
          <div className="flex gap-6">
            <a href="#contacto" className="hover:text-[#E85D9E] transition-colors">
              Ubicación
            </a>
            <a href="#inicio" className="hover:text-[#E85D9E] transition-colors">
              Volver Arriba
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
