"use client";

import React from "react";
import { Card, Button, Svg } from "@/components";
import { karenServices } from "@/data/karen_services";

const Services = () => {
  const handleQueryService = (title: string) => {
    const phoneNumber = "573157610282";
    const message = `Hola Karen! Me gustaría consultar disponibilidad e información detallada sobre el servicio de: ${title}.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="servicios" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] bg-[#FAD7E8]/30 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <span className="text-[#C9A227] text-xs font-bold tracking-widest uppercase mb-3">Qué Ofrecemos</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-[#1F1F1F] mb-6">
            Servicios pensados para ti
          </h2>
          <div className="w-24 h-1 bg-[#E85D9E] rounded-full mb-6"></div>
          <p className="text-gray-500 max-w-2xl text-base sm:text-lg leading-relaxed font-light">
            Cada tratamiento y diseño es realizado con extrema dedicación, utilizando productos de la más alta calidad para asegurar resultados duraderos y una experiencia de total relajación.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
          {karenServices.map((service) => (
            <Card
              key={service.id}
              title={service.title}
              media={service.image}
              mediaAlt={service.title}
              clickable={false}
              className="flex flex-col h-full overflow-hidden shadow-md border border-[#E85D9E]/5"
              footer={
                <div className="w-full pt-4 border-t border-gray-100 mt-auto">
                  <Button
                    nameBtn="Consultar Disponibilidad"
                    variant="outlined"
                    icon="whatsapp"
                    iconPosition="left"
                    iconSize="16px"
                    className="w-full text-sm font-semibold transition-all duration-300 transform hover:bg-[#E85D9E] hover:text-white"
                    onClick={() => handleQueryService(service.title)}
                  />
                </div>
              }
            >
              <div className="flex flex-col gap-4">
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
                
                {/* Features checklist */}
                <div className="flex flex-col gap-2.5 mt-2">
                  <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest">Especialidades:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-gray-500">
                        <span className="mt-0.5 flex-shrink-0">
                          <Svg icon="check" fontSize="12px" color="#C9A227" />
                        </span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
