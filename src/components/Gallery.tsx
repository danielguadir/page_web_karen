"use client";

import React, { useState, useEffect } from "react";
import { Gallery, Modal, Button, Svg } from "@/components";
import { karenGallery, KarenGalleryItem } from "@/data/karen_gallery";

const GallerySection = () => {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<KarenGalleryItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  // Avoid SSR portal issues
  useEffect(() => {
    setMounted(true);
  }, []);

  const filters = [
    { key: "all", label: "Todo" },
    { key: "unas", label: "Uñas" },
    { key: "cabello", label: "Cabello" },
    { key: "makeup", label: "Maquillaje" },
    { key: "estetica", label: "Estética" }
  ];

  const filteredItems = activeFilter === "all"
    ? karenGallery
    : karenGallery.filter(item => item.category === activeFilter);

  const handleItemClick = (item: any) => {
    const fullItem = karenGallery.find(g => g.id === item.id);
    if (fullItem) {
      setSelectedItem(fullItem);
      setIsModalOpen(true);
    }
  };

  const handleBookWork = () => {
    if (!selectedItem) return;
    const phoneNumber = "573157610282";
    const message = `Hola Karen! Vi este trabajo en tu página web: "${selectedItem.caption}". Me encantaría agendar una cita para hacerme algo similar.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="galeria" className="py-24 bg-[#FFF7FA] relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-[-10%] right-[-10%] w-[350px] h-[350px] bg-[#E85D9E]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <span className="text-[#C9A227] text-xs font-bold tracking-widest uppercase mb-3">Portafolio</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-[#1F1F1F] mb-6">
            Galería de trabajos
          </h2>
          <div className="w-24 h-1 bg-[#E85D9E] rounded-full mb-6"></div>
          <p className="text-gray-500 max-w-2xl text-base sm:text-lg leading-relaxed font-light">
            Conoce algunos diseños, cambios de look y servicios de belleza reales realizados para nuestras clientas en Cumbal e Ipiales.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                activeFilter === filter.key
                  ? "bg-[#E85D9E] text-white shadow-md shadow-[#E85D9E]/25 transform scale-105"
                  : "bg-white text-gray-600 border border-[#E85D9E]/10 hover:border-[#E85D9E]/30 hover:bg-[#FFF7FA]"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid Wrapper */}
        <div className="max-w-5xl mx-auto bg-white p-6 sm:p-8 rounded-[32px] border border-[#E85D9E]/10 shadow-xl relative group-gallery">
          {/* Overlay helpers to denote playability */}
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 text-gray-400 text-sm">
              No hay elementos para mostrar en esta categoría.
            </div>
          ) : (
            <div className="relative">
              <Gallery
                items={filteredItems.map(item => ({
                  id: item.id,
                  src: item.src,
                  thumbnail: item.thumbnail,
                  alt: item.alt,
                  caption: item.caption
                }))}
                columns={3}
                gap="1.5rem"
                aspectRatio="4:3"
                onItemClick={handleItemClick}
                clickable={true}
                showCaptions={false}
                className="gallery-custom-grid"
              />
              
              {/* Play icons visual aids overlay for video items in the gallery grid */}
              <div className="absolute pointer-events-none inset-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Note: Simply rendering standard CSS or relying on the gallery click is sufficient since the design system is robust */}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Visor Modal (Design System Wrapper) */}
      {mounted && selectedItem && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedItem(null);
          }}
          title={selectedItem.type === 'video' ? "Video Demostrativo" : "Detalle de Trabajo"}
          size="medium"
          showFooter={true}
          footer={
            <div className="flex flex-col sm:flex-row gap-3 w-full justify-between items-center">
              <span className="text-xs text-gray-500 font-semibold italic text-center sm:text-left">
                Karen Villota Beauty & Estética
              </span>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button
                  nameBtn="Cerrar"
                  variant="text"
                  className="px-5 py-2.5 text-xs text-gray-500 hover:bg-gray-100 rounded-full w-full sm:w-auto"
                  onClick={() => {
                    setIsModalOpen(false);
                    setSelectedItem(null);
                  }}
                />
                <Button
                  nameBtn="Quiero un servicio así"
                  variant="contained"
                  icon="whatsapp"
                  iconPosition="left"
                  iconSize="14px"
                  className="px-5 py-2.5 text-xs rounded-full w-full sm:w-auto transform hover:scale-105"
                  onClick={handleBookWork}
                />
              </div>
            </div>
          }
        >
          <div className="flex flex-col gap-4 items-center">
            {/* Asset container */}
            <div className="w-full overflow-hidden rounded-2xl bg-black border border-[#E85D9E]/10 flex items-center justify-center relative min-h-[300px]">
              {selectedItem.type === "video" ? (
                <video
                  src={selectedItem.src}
                  controls
                  autoPlay
                  className="w-full max-h-[50vh] object-contain rounded-2xl"
                />
              ) : (
                <img
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  className="w-full max-h-[50vh] object-contain rounded-2xl"
                />
              )}
            </div>

            {/* Description */}
            <div className="w-full text-center px-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E85D9E]/10 text-[#E85D9E] text-[10px] font-extrabold uppercase tracking-wider mb-2">
                <Svg icon={selectedItem.type === 'video' ? 'star' : 'brush'} fontSize="10px" color="#E85D9E" />
                Categoría: {selectedItem.category === 'makeup' ? 'Maquillaje' : selectedItem.category === 'unas' ? 'Uñas' : selectedItem.category === 'cabello' ? 'Cabello' : 'Estética'}
              </span>
              <p className="text-gray-700 text-sm font-medium leading-relaxed">
                {selectedItem.caption}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {selectedItem.alt}
              </p>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};

export default GallerySection;
