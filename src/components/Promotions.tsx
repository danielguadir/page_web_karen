"use client";

import React from "react";
import { Card, Button } from "@/components";

interface Promotion {
  id: string;
  title: string;
  tag: string;
  description: string;
  price: string;
  image: string;
  whatsappMessage: string;
}

const Promotions = () => {
  const promotions: Promotion[] = [
    {
      id: "promo-unas",
      title: "Uñas Soft Gel + Diseño Libre",
      tag: "Uñas Premium",
      description: "Luce unas manos impecables y duraderas. Incluye colocación de soft gel y decoración de diseño a mano alzada.",
      price: "Especial del Mes",
      image: "/images/karen/unas.png",
      whatsappMessage: "Hola Karen! Quisiera preguntar disponibilidad y agendar la promoción del mes: 'Uñas Soft Gel + Diseño Libre'."
    },
    {
      id: "promo-capilar",
      title: "Alisado Orgánico + Hidratación",
      tag: "Restauración Capilar",
      description: "Dale vida y brillo espejo a tu cabello. Alisado con ingredientes orgánicos y tratamiento reconstructor profundo.",
      price: "Paquete Recomendado",
      image: "/images/karen/peinado_y_estetica.jpg",
      whatsappMessage: "Hola Karen! Estoy muy interesada en agendar la promoción: 'Alisado Orgánico + Hidratación'."
    },
    {
      id: "promo-mirada",
      title: "Lifting de Pestañas + Cejas Henna",
      tag: "Mirada Impactante",
      description: "Define tu mirada de inmediato. Rizado semipermanente de tus pestañas naturales más diseño y sombreado de cejas.",
      price: "Combo de Temporada",
      image: "/images/karen/peinado_y_cejas.jpg",
      whatsappMessage: "Hola Karen! Quisiera consultar la disponibilidad de la promoción: 'Lifting de Pestañas + Cejas Henna'."
    }
  ];

  const handleAskPromo = (message: string) => {
    const phoneNumber = "573157610282";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="promociones" className="py-24 bg-[#FFF7FA] relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-[-10%] left-[-10%] w-[320px] h-[320px] bg-[#E85D9E]/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <span className="text-[#C9A227] text-xs font-bold tracking-widest uppercase mb-3">Ofertas Especiales</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-[#1F1F1F] mb-6">
            Destacados del mes
          </h2>
          <div className="w-24 h-1 bg-[#E85D9E] rounded-full mb-6"></div>
          <p className="text-gray-500 max-w-2xl text-base sm:text-lg leading-relaxed font-light">
            Aprovecha nuestros combos especiales diseñados para consentirte y cuidar tu cabello, uñas y mirada al mejor precio. ¡Cambian cada mes!
          </p>
        </div>

        {/* Promotions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {promotions.map((promo) => (
            <Card
              key={promo.id}
              title={promo.title}
              media={promo.image}
              mediaAlt={promo.title}
              clickable={false}
              className="flex flex-col h-full bg-white border border-[#E85D9E]/10 rounded-[28px] overflow-hidden shadow-lg transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              footer={
                <div className="pt-4 border-t border-gray-50 mt-auto flex flex-col gap-4">
                  <div className="flex justify-between items-center px-1">
                    <span className="text-[10px] font-extrabold uppercase text-[#C9A227] tracking-widest">Estado</span>
                    <span className="text-xs font-bold text-[#E85D9E] bg-[#E85D9E]/10 px-3 py-1 rounded-full uppercase tracking-wider">
                      {promo.price}
                    </span>
                  </div>
                  <Button
                    nameBtn="Preguntar Disponibilidad"
                    variant="contained"
                    icon="whatsapp"
                    iconPosition="left"
                    iconSize="16px"
                    className="w-full text-xs font-bold py-3.5 transition-all duration-300"
                    onClick={() => handleAskPromo(promo.whatsappMessage)}
                  />
                </div>
              }
            >
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-extrabold uppercase text-[#C9A227] tracking-widest flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227] animate-pulse"></span>
                  {promo.tag}
                </span>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                  {promo.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Promotions;
