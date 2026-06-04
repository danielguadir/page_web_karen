"use client";

import React from "react";
import { Button, Svg } from "@/components";

const About = () => {
  const phoneNumber = "573157610282";
  const message = "Hola Karen! Quisiera agendar una cita para un cambio de look o servicio de belleza.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <section id="sobre-mi" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] bg-[#FAD7E8]/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Media Column (Left) */}
          <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-[32px] overflow-hidden p-2.5 bg-gradient-to-tr from-[#E85D9E]/20 via-white to-[#C9A227]/20 shadow-xl group">
              <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-gray-100 border border-[#E85D9E]/10 z-10">
                <video
                  src="/videos/karen/pestanas.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls={false}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
              </div>

              {/* Decorative background box behind the media */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#FAD7E8] rounded-3xl -z-10 opacity-60"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#C9A227]/10 rounded-3xl -z-10"></div>
              
              {/* Glass text badge */}
              <div className="absolute bottom-6 left-6 right-6 z-20 bg-white/90 backdrop-blur-md border border-[#E85D9E]/10 p-4 rounded-2xl shadow-xl text-center">
                <p className="text-xs font-bold text-[#E85D9E] uppercase tracking-widest mb-1">
                  Espacio Profesional
                </p>
                <p className="text-[10px] text-gray-400 font-semibold uppercase">
                  Bioseguridad y Comodidad Garantizada
                </p>
              </div>
            </div>
          </div>

          {/* Text Column (Right) */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left order-1 lg:order-2">
            <span className="text-[#C9A227] text-xs font-bold tracking-widest uppercase">Sobre la Especialista</span>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-[#1F1F1F]">
              Karen Villota Beauty
            </h2>
            <div className="w-20 h-1 bg-[#E85D9E] rounded-full mx-auto lg:mx-0"></div>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-light mt-2">
              Soy <strong>Karen Villota</strong>, especialista apasionada por el arte de la belleza, el cuidado de las uñas, el maquillaje y la salud capilar. Mi propósito fundamental es que cada clienta que visite mi espacio viva una experiencia relajante, única y totalmente personalizada.
            </p>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-light">
              Me enfoco en cuidar con dedicación cada detalle de tu apariencia física, aplicando las mejores técnicas del mercado y productos certificados para que te sientas segura, cómoda y radiante con tu propio estilo.
            </p>

            {/* Structured core values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-left">
              <div className="p-4 rounded-2xl bg-[#FFF7FA] border border-[#E85D9E]/5 flex gap-3.5 items-start">
                <div className="w-8 h-8 rounded-full bg-[#E85D9E]/10 flex items-center justify-center flex-shrink-0">
                  <Svg icon="location" fontSize="16px" color="#E85D9E" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-1">Sedes de Cuidado</h4>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">Atención premium personalizada en Cumbal e Ipiales.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFF7FA] border border-[#E85D9E]/5 flex gap-3.5 items-start">
                <div className="w-8 h-8 rounded-full bg-[#C9A227]/10 flex items-center justify-center flex-shrink-0">
                  <Svg icon="star" fontSize="16px" color="#C9A227" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-1">Servicios Únicos</h4>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">Diseños de uñas semipermanentes y acrílicas a mano alzada.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFF7FA] border border-[#E85D9E]/5 flex gap-3.5 items-start">
                <div className="w-8 h-8 rounded-full bg-[#E85D9E]/10 flex items-center justify-center flex-shrink-0">
                  <Svg icon="brush" fontSize="16px" color="#E85D9E" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-1">Maquillaje Profesional</h4>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">De gala, social o artístico de alta duración.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFF7FA] border border-[#E85D9E]/5 flex gap-3.5 items-start">
                <div className="w-8 h-8 rounded-full bg-[#C9A227]/10 flex items-center justify-center flex-shrink-0">
                  <Svg icon="check" fontSize="16px" color="#C9A227" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-1">Cuidado Capilar</h4>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">Alisados orgánicos con brillo extremo y nutrición.</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-center lg:justify-start">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button
                  nameBtn="Conectar por WhatsApp"
                  variant="contained"
                  icon="whatsapp"
                  iconPosition="left"
                  iconSize="18px"
                  className="px-8 py-3.5 font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-md"
                />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
