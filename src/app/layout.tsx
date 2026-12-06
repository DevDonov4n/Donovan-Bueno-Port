import type { Metadata, Viewport } from "next";
import { Space_Grotesk, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap"
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Donovan Bueno | Software Developer",
  description: "Portfólio de Donovan Bueno — desenvolvedor de software, projetos, experiência e trajetória na tecnologia.",
  metadataBase: new URL("https://portfoliodonovan.vercel.app"),
  openGraph: {
    title: "Donovan Bueno | Software Developer",
    description: "Transformando ideias em experiências digitais.",
    url: "https://portfoliodonovan.vercel.app",
    siteName: "Donovan Bueno",
    locale: "pt_BR",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#111018",
  colorScheme: "dark"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${spaceGrotesk.variable} ${dmSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
