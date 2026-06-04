"use client";

import React from "react";
import { Card, Button, Svg } from "@/components";

const Contact = () => {
  const phoneNumber = "3157610282";
  const formattedPhone = "+57 315 761 0282";
  const whatsappUrl = `https://wa.me/57${phoneNumber}?text=${encodeURIComponent("Hola Karen! Quisiera consultar disponibilidad y agendar una cita.")}`;
  const instagramUrl = "https://www.instagram.com/karen_villota22/";
  const facebookUrl = "https://www.facebook.com/profile.php?id=100057616532473";
  const mapsUrl = "https://maps.app.goo.gl/HuZ7vnBey56yuhwB7";

  return (
    <section id="contacto" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[350px] h-[350px] bg-[#FAD7E8]/30 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <span className="text-[#C9A227] text-xs font-bold tracking-widest uppercase mb-3">Encuéntranos</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-[#1F1F1F] mb-6">
            Contacto y ubicación
          </h2>
          <div className="w-24 h-1 bg-[#E85D9E] rounded-full mb-6"></div>
          <p className="text-gray-500 max-w-2xl text-base sm:text-lg leading-relaxed font-light">
            ¿Lista para consentirte? Ponte en contacto directo con nosotros para agendar tu cita, consultar precios de servicios personalizados o resolver cualquier duda.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto">
          
          {/* Direct Channels Card (Left) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <Card
              title="Canales de Atención Directa"
              clickable={false}
              className="flex-grow p-6 sm:p-8 bg-white border border-[#E85D9E]/10 rounded-[28px] shadow-lg flex flex-col gap-6"
            >
              <div className="flex flex-col gap-6 mt-4">
                {/* WhatsApp Channel */}
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:bg-[#25D366]/20">
                    <Svg icon="whatsapp" fontSize="24px" color="#25D366" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest">WhatsApp Citas</div>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-gray-800 hover:text-[#E85D9E] transition-colors"
                    >
                      {formattedPhone}
                    </a>
                  </div>
                </div>

                {/* Instagram Channel */}
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-[#E1306C]/10 flex items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:bg-[#E1306C]/20">
                    <Svg icon="star" fontSize="24px" color="#E1306C" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest">Instagram</div>
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-gray-800 hover:text-[#E85D9E] transition-colors"
                    >
                      @karen_villota22
                    </a>
                  </div>
                </div>

                {/* Facebook Channel */}
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-[#1877F2]/10 flex items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:bg-[#1877F2]/20">
                    <Svg icon="check" fontSize="24px" color="#1877F2" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest">Facebook</div>
                    <a
                      href={facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-gray-800 hover:text-[#E85D9E] transition-colors"
                    >
                      Karen Villota (Perfil Oficial)
                    </a>
                  </div>
                </div>

                {/* Direct Action Button */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <Button
                      nameBtn="Agendar Cita Ahora"
                      variant="contained"
                      icon="whatsapp"
                      iconPosition="left"
                      iconSize="18px"
                      className="w-full py-4 font-bold"
                    />
                  </a>
                </div>
              </div>
            </Card>
          </div>

          {/* Location & Hours Card (Right) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <Card
              title="Ubicación y Horarios de Atención"
              clickable={false}
              className="flex-grow p-6 sm:p-8 bg-white border border-[#E85D9E]/10 rounded-[28px] shadow-lg flex flex-col gap-6"
            >
              <div className="flex flex-col gap-6 mt-4">
                
                {/* Location item */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#C9A227]/10 flex items-center justify-center flex-shrink-0">
                    <Svg icon="location" fontSize="24px" color="#C9A227" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest">Dirección Principal</div>
                    <p className="text-sm font-semibold text-gray-800">
                      Cumbal, Nariño, Colombia
                    </p>
                    <p className="text-xs text-gray-500 font-light mt-1">
                      Servicio en punto físico y atención personalizada a domicilio (previa agenda en Cumbal e Ipiales).
                    </p>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C9A227] hover:text-[#E85D9E] transition-colors mt-2"
                    >
                      Ver en Google Maps
                      <span>→</span>
                    </a>
                  </div>
                </div>

                {/* Operating hours item */}
                <div className="flex items-start gap-4 pt-4 border-t border-gray-100">
                  <div className="w-12 h-12 rounded-full bg-[#E85D9E]/10 flex items-center justify-center flex-shrink-0">
                    <Svg icon="cog" fontSize="24px" color="#E85D9E" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest">Horarios de Atención</div>
                    <ul className="text-xs text-gray-600 font-light flex flex-col gap-1.5 mt-2">
                      <li className="flex justify-between gap-4 font-semibold text-gray-800">
                        <span>Lunes a Sábado:</span>
                        <span>8:00 AM - 7:00 PM</span>
                      </li>
                      <li className="flex justify-between gap-4">
                        <span>Domingo:</span>
                        <span className="text-[#C9A227] font-bold uppercase tracking-wider">Bajo Previa Cita</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
