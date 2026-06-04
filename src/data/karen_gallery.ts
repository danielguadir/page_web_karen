export interface KarenGalleryItem {
  id: string;
  src: string;
  thumbnail: string;
  alt: string;
  caption: string;
  category: 'unas' | 'cabello' | 'makeup' | 'estetica';
  type: 'image' | 'video';
}

export const karenGallery: KarenGalleryItem[] = [
  {
    id: "unas-video-intro",
    src: "/videos/karen/intro_unas.mp4",
    thumbnail: "/images/karen/unas.png",
    alt: "Video de presentación - Diseños de Uñas y WhatsApp",
    caption: "Video de presentación: Diseños de uñas personalizados",
    category: "unas",
    type: "video"
  },
  {
    id: "unas-foto-main",
    src: "/images/karen/unas.png",
    thumbnail: "/images/karen/unas.png",
    alt: "Diseño elegante de uñas acrílicas con destellos",
    caption: "Uñas acrílicas esculpidas con acabado premium y brillos",
    category: "unas",
    type: "image"
  },
  {
    id: "cabello-video-pelo",
    src: "/videos/karen/pelo_cafe.mp4",
    thumbnail: "/images/karen/peinado_y_estetica.jpg",
    alt: "Video de alisado y brillo capilar espectacular",
    caption: "Alisado capilar orgánico con brillo espejo de larga duración",
    category: "cabello",
    type: "video"
  },
  {
    id: "cabello-foto-peinado",
    src: "/images/karen/peinado_y_estetica.jpg",
    thumbnail: "/images/karen/peinado_y_estetica.jpg",
    alt: "Peinado elegante y cuidado capilar profesional",
    caption: "Peinado de gala y tratamiento de nutrición capilar profunda",
    category: "cabello",
    type: "image"
  },
  {
    id: "makeup-foto-halloween1",
    src: "/images/karen/hallowen_trabajorealizado.jpg",
    thumbnail: "/images/karen/hallowen_trabajorealizado.jpg",
    alt: "Maquillaje artístico para Halloween",
    caption: "Caracterización y maquillaje artístico detallado para Halloween",
    category: "makeup",
    type: "image"
  },
  {
    id: "makeup-foto-halloween2",
    src: "/images/karen/images_hallowen.jpg",
    thumbnail: "/images/karen/images_hallowen.jpg",
    alt: "Maquillaje Halloween en tonos oscuros",
    caption: "Maquillaje temático y caracterización para eventos y festividades",
    category: "makeup",
    type: "image"
  },
  {
    id: "estetica-video-pestanas",
    src: "/videos/karen/pestanas.mp4",
    thumbnail: "/images/karen/peinado_y_cejas.jpg",
    alt: "Video de lifting de pestañas y cejas perfectas",
    caption: "Lifting de pestañas profesional con sombreado de cejas",
    category: "estetica",
    type: "video"
  },
  {
    id: "estetica-foto-cejas",
    src: "/images/karen/peinado_y_cejas.jpg",
    thumbnail: "/images/karen/peinado_y_cejas.jpg",
    alt: "Laminado de cejas y mirada definida",
    caption: "Perfilado y sombreado de cejas con tinte semipermanente",
    category: "estetica",
    type: "image"
  }
];
