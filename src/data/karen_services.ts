export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: 'unas' | 'cabello' | 'makeup' | 'estetica';
  image: string;
  icon: string;
  features: string[];
}

export const karenServices: ServiceItem[] = [
  {
    id: "unas",
    title: "Uñas Elegantes",
    description: "Diseños personalizados de uñas acrílicas, soft gel y cuidado especializado de tus manos.",
    category: "unas",
    image: "/images/karen/unas.png",
    icon: "palette",
    features: [
      "Soft Gel (Uñas de gel ultra ligeras)",
      "Uñas Acrílicas esculpidas",
      "Diseños artísticos a mano alzada",
      "Mantenimiento y esmaltado semipermanente"
    ]
  },
  {
    id: "cabello",
    title: "Cuidado Capilar & Alisados",
    description: "Alisados profesionales, hidrataciones intensivas y colorimetría para un cabello radiante y sano.",
    category: "cabello",
    image: "/images/karen/peinado_y_estetica.jpg",
    icon: "star",
    features: [
      "Alisados orgánicos y progresivos",
      "Hidratación capilar intensiva (botox/keratina)",
      "Colorimetría personalizada",
      "Cortes y peinados para ocasiones especiales"
    ]
  },
  {
    id: "makeup",
    title: "Maquillaje Profesional",
    description: "Maquillaje social, artístico y de caracterización para lucir espectacular en tus eventos.",
    category: "makeup",
    image: "/images/karen/hallowen_trabajorealizado.jpg",
    icon: "brush",
    features: [
      "Maquillaje social y para novias o quinceañeras",
      "Maquillaje artístico y temático (Halloween)",
      "Preparación e hidratación de la piel premium",
      "Aplicación de pestañas postizas premium"
    ]
  },
  {
    id: "estetica",
    title: "Estética & Mirada Perfecta",
    description: "Lifting de pestañas, sombreado de cejas y tratamientos complementarios para realzar tu belleza natural.",
    category: "estetica",
    image: "/images/karen/peinado_y_cejas.jpg",
    icon: "eye",
    features: [
      "Lifting y rizado de pestañas naturales",
      "Diseño y depilación de cejas",
      "Sombreado semipermanente con henna",
      "Tratamientos de rejuvenecimiento de la mirada"
    ]
  }
];
