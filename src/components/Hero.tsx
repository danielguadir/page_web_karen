"use client";

import React from "react";
import { Button, Svg } from "@/components";

const Hero = () => {
  const phoneNumber = "573157610282";
  const message = "Hola Karen, vi tu página web y me gustaría agendar una cita contigo.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <section id="inicio" className="relative min-h-[85vh] flex items-center bg-[#FFF7FA] bg-grid-pink py-12 md:py-20 overflow-hidden">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-[-10%] left-[-10%] w-[350px] h-[350px] bg-[#FAD7E8]/40 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[450px] h-[450px] bg-[#E85D9E]/10 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Column */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E85D9E]/10 border border-[#E85D9E]/25 text-[#E85D9E] text-xs font-bold tracking-widest uppercase w-fit mx-auto lg:mx-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E85D9E] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E85D9E]"></span>
              </span>
              Atención Exclusiva en Cumbal & Ipiales
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-serif text-[#1F1F1F] leading-[1.15] tracking-tight">
              Belleza, uñas <br className="hidden sm:block" />
              y cuidado capilar en <br className="hidden sm:block" />
              <span className="text-[#E85D9E] relative">
                Cumbal
                <span className="absolute bottom-1 left-0 w-full h-[6px] bg-[#C9A227]/30 rounded-full"></span>
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              Servicios personalizados de uñas acrílicas, soft gel, maquillaje social y artístico, alisados de alta gama y tratamientos de estética diseñados para resaltar tu estilo y elegancia con confianza.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mt-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button
                  nameBtn="Agendar Cita"
                  variant="contained"
                  icon="whatsapp"
                  iconPosition="left"
                  iconSize="20px"
                  className="w-full sm:w-auto px-8 py-4 text-base transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                />
              </a>
              <a href="#servicios" className="w-full sm:w-auto">
                <Button
                  nameBtn="Ver Servicios"
                  variant="outlined"
                  iconPosition="right"
                  className="w-full sm:w-auto px-8 py-4 text-base transition-all duration-300 transform hover:scale-105"
                />
              </a>
            </div>
            
            {/* Soft trust badges */}
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-6 mt-8 pt-6 border-t border-[#E85D9E]/10 text-xs text-gray-500 font-semibold uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <Svg icon="check" fontSize="16px" color="#C9A227" />
                Materiales Premium
              </div>
              <div className="flex items-center gap-2">
                <Svg icon="check" fontSize="16px" color="#C9A227" />
                Especialista Certificada
              </div>
              <div className="flex items-center gap-2">
                <Svg icon="check" fontSize="16px" color="#C9A227" />
                Atención 100% Personalizada
              </div>
            </div>
          </div>

          {/* Multimedia Column */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-[420px] aspect-[9/16] rounded-[32px] overflow-hidden p-2 bg-gradient-to-tr from-[#C9A227]/30 via-white to-[#E85D9E]/30 shadow-2xl group">
              <div className="absolute inset-0 bg-[#FFF7FA]/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[30px] z-20"></div>
              
              <div className="relative w-full h-full rounded-[26px] overflow-hidden bg-white z-10 border border-[#E85D9E]/10">
                <video
                  src="/videos/karen/intro_unas.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls={false}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>

              {/* Floating badges for a highly premium look */}
              <div className="absolute -bottom-4 -left-4 z-30 bg-white/90 backdrop-blur-md border border-[#E85D9E]/15 px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce animate-duration-[4000ms]">
                <div className="w-10 h-10 bg-[#E85D9E]/10 rounded-full flex items-center justify-center">
                  <Svg icon="star" fontSize="18px" color="#E85D9E" />
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase">Calificación</div>
                  <div className="text-sm font-bold text-gray-800">100% Clientes Felices</div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 z-30 bg-white/90 backdrop-blur-md border border-[#C9A227]/20 px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-pulse">
                <div className="w-10 h-10 bg-[#C9A227]/10 rounded-full flex items-center justify-center">
                  <Svg icon="palette" fontSize="18px" color="#C9A227" />
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase">Estilo</div>
                  <div className="text-sm font-bold text-gray-800">Diseños Únicos</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
