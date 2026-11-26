import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Geist, Jost } from "next/font/google";
import { siteUrl } from "@/lib/site";
import { getTheme } from "@/server/theme";
import "./globals.css";

const geist = Geist({ variable: "--font-body", subsets: ["latin"] });

// Tienda: Bodoni Moda (titulares, con eje óptico) y Jost (texto y versalitas, como la leyenda del logo).
const bodoni = Bodoni_Moda({ variable: "--font-bodoni", subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"] });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: "OFFLINE", template: "%s · OFFLINE" },
  description: "Offline: marca de ropa para mujer. Eliges aquí, pides por WhatsApp.",
};

// Color de la barra del navegador: sigue al sistema salvo que el visitante haya elegido un modo.
export async function generateViewport(): Promise<Viewport> {
  const forced = await getTheme();
  if (forced) return { themeColor: forced === "dark" ? "#2a000c" : "#fdf3f5", colorScheme: forced };
  return {
    themeColor: [
      { media: "(prefers-color-scheme: light)", color: "#fdf3f5" },
      { media: "(prefers-color-scheme: dark)", color: "#2a000c" },
    ],
    colorScheme: "light dark",
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const theme = await getTheme();
  return (
    <html lang="es" data-theme={theme} className={`${geist.variable} ${bodoni.variable} ${jost.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
