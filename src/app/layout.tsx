import type { Metadata } from "next";
import { Inter, Mountains_of_Christmas } from "next/font/google";
import "./globals.css";
import { isChristmas } from "../utils/contador";
import Rodape from "@/components/Rodape";
import ViradaDoNatal from "@/components/ViradaDoNatal";
import ModalVespera from "@/components/ModalVespera";

const inter = Inter({ subsets: ["latin"] });
const natalina = Mountains_of_Christmas({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-mountains-of-christmas",
  adjustFontFallback: false, // o Next não tem métricas de fallback para esta fonte
  fallback: ["cursive"],
});

export const metadata: Metadata = {
  title: isChristmas() ? "Feliz Natal" : "Contador de Dias até o Natal",
  description: "Um contador regressivo até o Natal!",
};

// Aplica o tema antes da primeira pintura (evita piscar claro/escuro).
// Sem escolha salva, segue o tema do sistema.
const scriptTema = `(function(){try{var t=localStorage.getItem('tema');var d=t?t==='escuro':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-br" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />      </head>
      <body
        className={
          `${inter.className} ${natalina.variable} antialiased flex items-center justify-center h-screen
          bg-amber-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100`
        }
      >
        {children}
        <Rodape />
        <ViradaDoNatal />
        <ModalVespera />
      </body>
    </html>
  );
}
