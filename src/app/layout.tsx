import type { Metadata } from "next";
import { Abhaya_Libre, Inter } from "next/font/google";
import "./globals.css";

const abhayaLibre = Abhaya_Libre({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Busschop Zwembaden | Exclusieve Zwembadbouw & Renovatie",
  description: "Uw partner voor hoogwaardige nieuwbouwzwembaden, zwembadrenovatie en slimme zwembadtechnieken. Ervaar puur vakmanschap en zorgeloos zwemplezier.",
  keywords: ["zwembad bouwen", "zwembadrenovatie", "zwembadtechniek", "Busschop Zwembaden", "Aalter", "exclusieve zwembaden"],
  openGraph: {
    title: "Busschop Zwembaden | Exclusieve Zwembadbouw & Renovatie",
    description: "Uw partner voor hoogwaardige nieuwbouwzwembaden, zwembadrenovatie en slimme zwembadtechnieken.",
    url: "https://www.busschopzwembaden.be/",
    siteName: "Busschop Zwembaden",
    locale: "nl_NL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="nl"
      className={`${abhayaLibre.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fcfbfa] text-stone-900 selection:bg-teal-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}

