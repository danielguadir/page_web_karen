import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import "@/design-system/components/UXLib/styles/cmpStyles.scss";

import Navbar from "@/layout/Navbar";
import Footer from "@/layout/Footer";
import WhatsAppButton from "@/layout/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Karen Villota | Belleza, Uñas y Cuidado Capilar en Cumbal & Ipiales",
  description: "Resalta tu belleza única con Karen Villota. Especialista en Uñas Acrílicas, Soft Gel, Alisados orgánicos, Colorimetría, Lifting de pestañas y Maquillaje profesional en Cumbal e Ipiales. ¡Separa tu cita por WhatsApp!",
  keywords: ["Karen Villota", "Uñas Cumbal", "Alisados Cumbal", "Maquillaje Cumbal", "Pestañas Cumbal", "Belleza Cumbal", "Uñas Ipiales", "Karen Villota Beauty"],
  icons: {
    icon: "/images/karen/unas.png",
  },
  openGraph: {
    title: "Karen Villota | Belleza, Uñas y Cuidado Capilar",
    description: "Estética profesional, maquillaje y cuidado capilar en Cumbal e Ipiales. Diseños únicos y atención personalizada.",
    images: ["/images/karen/unas.png"],
    type: "website"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${montserrat.variable} ${playfair.variable} font-sans antialiased min-h-screen flex flex-col bg-[#FFF7FA] text-[#1F1F1F]`}
      >
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
