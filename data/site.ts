/**
 * Satu tempat untuk mengubah identitas dan tautan.
 * Isi null berarti belum dikonfirmasi untuk dipublikasikan,
 * dan tautannya tidak akan dirender sama sekali.
 */
export const site = {
  name: "Helmi Ismono",
  nickname: "Blue",
  location: "Semarang, Central Java, Indonesia",
  // Patung marmer gelap gaya mitologi Yunani pilihan final Blue, 23 Des 2026.
  photo: "/images/blue-greek-statue.webp" as string | null,
  links: {
    github: "https://github.com/blueefiree" as string | null,
    email: null as string | null, // contoh: "mailto:nama@contoh.com"
    linkedin: null as string | null,
    instagram: null as string | null,
    whatsapp: null as string | null, // contoh: "https://wa.me/62xxxxxxxxxxx"
    cv: null as string | null, // contoh: "/cv-helmi-ismono.pdf"
  },
};

export const contactLinks = [
  { label: "GitHub", href: site.links.github },
  { label: "Email", href: site.links.email },
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "Instagram", href: site.links.instagram },
  { label: "WhatsApp", href: site.links.whatsapp },
  { label: "CV", href: site.links.cv },
].filter((l): l is { label: string; href: string } => Boolean(l.href));

/**
 * Rangkaian foto pose asli untuk potret reaktif, bila Blue mau.
 * Biarkan null sampai fotonya benar benar ada. Lihat README.
 */
export const photoPoses: {
  center: string; left: string; right: string; up: string; down: string;
  upLeft: string; upRight: string; downLeft: string; downRight: string; blink: string;
} | null = null;
