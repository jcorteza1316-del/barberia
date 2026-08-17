import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deluxe Barber Shop | Barberia Premium",
  description:
    "Experiencia premium en barberia masculina. Cortes, afeitados clasicos y tratamientos capilares con los mejores profesionales. Reserva tu cita hoy.",
  keywords: "barberia, corte de cabello, barber shop, afeitado, barba, tratamiento capilar",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-negro text-blanco antialiased">{children}</body>
    </html>
  );
}
