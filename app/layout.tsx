import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Motion from "@/components/Motion";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

export const metadata: Metadata = {
  // Domain tetap belum ada; pakai alamat Vercel yang live supaya
  // gambar pratinjau tautan (og:image) jadi alamat absolut.
  metadataBase: new URL("https://portfolio-blue-pearl-tau.vercel.app"),
  title: "Helmi Ismono, Blue. Portofolio",
  description:
    "Helmi Ismono, dipanggil Blue, developer di Semarang, Central Java, Indonesia. Barista di kafe. QA di tim. Dia memimpin 23:59 Devs, memeriksa kualitas, dan bekerja part time sebagai barista. Karyanya MindSpace, Hinggo, dan 00:01.",
  openGraph: {
    title: "Helmi Ismono, Blue. Portofolio",
    description: "Barista di kafe. QA di tim. MindSpace, Hinggo, dan 00:01, ditulis apa adanya.",
    type: "website",
    locale: "id_ID",
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem("blue-theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="light";}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${archivo.variable} ${plexMono.variable}`}>
        <Motion />
        {children}
      </body>
    </html>
  );
}
