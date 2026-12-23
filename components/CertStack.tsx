"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Penghargaan sebagai stacking cards: empat sertifikat landscape menumpuk
 * seperti lembar kertas di meja kafe. Tiap lembar sticky dengan offset
 * bertingkat, lembar berikutnya menutupinya saat scroll, yang tertutup
 * mengecil tipis dan meredup. Rail kiri sticky menunjukkan counter,
 * penerbit, dan tahun lembar yang sedang di atas. Tanpa gestur tersembunyi:
 * scroll biasa, klik gambar atau tautan eksplisit membuka ukuran penuh.
 * Reduced motion dan print menjadi daftar biasa lewat CSS.
 */

const CERTS = [
  {
    id: "sertif-kisef",
    index: "01",
    title: "Silver Medal",
    publisher: "KISEF",
    year: "2023",
    accent: "Karangturi International Science and Entrepreneurship Fair 2023",
    desc: "Penghargaan tim dari SMKN 10 Semarang, bersama Putra Surya Pangestu dan Fanylia Asmara Yoga, pada ajang bertema Sustainable Development Goals for A Better Future di Semarang, 20 sampai 24 Februari 2023.",
    caption: "Certificate of Acknowledgement, KISEF 2023.",
    src: "/images/kisef-2023-silver-medal.jpg",
    width: 1600,
    height: 1132,
    alt: "Sertifikat Silver Medal Karangturi International Science and Entrepreneurship Fair 2023 untuk Helmi Ismono, Putra Surya Pangestu, dan Fanylia Asmara Yoga dari SMKN 10 Semarang",
    aria: "Lihat sertifikat Silver Medal KISEF 2023 ukuran penuh",
  },
  {
    id: "sertif-zicare",
    index: "02",
    title: "Magang Zi.Care",
    publisher: "Zi.Care",
    year: "2024",
    accent: "13 Februari sampai 28 Juni 2024",
    desc: "Program magang di Zi.Care selesai. Sertifikatnya mencatat kontribusi pada proyek yang mendukung transformasi digital layanan kesehatan.",
    caption: "Certificate of Internship Completion, Zi.Care.",
    src: "/images/zicare-internship-certificate.png",
    width: 2339,
    height: 1653,
    alt: "Sertifikat penyelesaian magang Helmi Ismono di Zi.Care, 13 Februari sampai 28 Juni 2024",
    aria: "Lihat sertifikat magang Zi.Care ukuran penuh",
  },
  {
    id: "sertif-unissula",
    index: "03",
    title: "Magang FK Unissula",
    publisher: "FK Unissula",
    year: "2024",
    accent: "Unit ICT, 16 September sampai 16 November 2024",
    desc: "Magang kerja dua bulan di Unit ICT Fakultas Kedokteran Unissula. Piagamnya mencatat magang itu dilaksanakan dengan baik dan penuh tanggung jawab.",
    caption: "Piagam magang kerja, Unit ICT FK Unissula.",
    src: "/images/fk-unissula-ict-internship.jpg",
    width: 1488,
    height: 1130,
    alt: "Piagam magang kerja Helmi Ismono di Unit ICT Fakultas Kedokteran Unissula, 16 September sampai 16 November 2024",
    aria: "Lihat piagam magang FK Unissula ukuran penuh",
  },
  {
    id: "sertif-stack",
    index: "04",
    title: "Semifinal STACK 2026",
    publisher: "GDGoC ITB",
    year: "2026",
    accent: "STACK GDGoC ITB Hackathon 2026, bersama Team 23:59 Devs",
    desc: "Sertifikat pencapaian untuk Helmi Ismono karena lolos ke semifinal bersama Team 23:59 Devs di STACK GDGoC ITB Hackathon 2026. Sertifikatnya bertanggal Bandung, 23 Desember 2026.",
    caption: "Certificate of Achievement, STACK GDGoC ITB Hackathon 2026.",
    src: "/images/stack-2026-semifinalist.jpg",
    width: 1600,
    height: 1131,
    alt: "Certificate of Achievement STACK GDGoC ITB Hackathon 2026 untuk Helmi Ismono yang lolos ke semifinal bersama Team 23:59 Devs, Bandung 23 Desember 2026",
    aria: "Lihat sertifikat semifinal STACK 2026 ukuran penuh",
  },
];

export default function CertStack() {
  const [active, setActive] = useState(0);
  const sheetRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const sheets = sheetRefs.current.filter(Boolean) as HTMLLIElement[];
      const rects = sheets.map((s) => s.getBoundingClientRect());

      /* Lembar aktif: yang terakhir yang tepinya sudah melewati 45% layar */
      let current = 0;
      rects.forEach((r, i) => {
        if (r.top <= window.innerHeight * 0.45) current = i;
      });
      setActive((prev) => (prev === current ? prev : current));

      /* Lembar tertutup mengecil ke 0,97 dan meredup tipis, transform saja */
      sheets.forEach((sheet, i) => {
        const next = rects[i + 1];
        if (!next) {
          sheet.style.transform = "";
          sheet.style.filter = "";
          return;
        }
        const distance = next.top - rects[i].top;
        const span = Math.max(rects[i].height * 0.85, 1);
        const p = Math.min(1, Math.max(0, 1 - distance / span));
        sheet.style.transform = p > 0 ? `scale(${1 - 0.03 * p})` : "";
        sheet.style.filter = p > 0 ? `brightness(${1 - 0.1 * p})` : "";
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const current = CERTS[active];

  return (
    <div className="cert-layout mt-14">
      <aside className="cert-rail" aria-label="Indeks sertifikat">
        <p className="cert-rail-label">Sertifikat asli</p>
        <p className="cert-counter tnum" aria-hidden="true">
          {current.index}
          <span className="cert-counter-total"> / 04</span>
        </p>
        <p className="cert-rail-meta tnum">
          {current.publisher}{" "}
          <span className="cert-rail-year">{current.year}</span>
        </p>
        <ol className="cert-index">
          {CERTS.map((c, i) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className={i === active ? "is-active" : undefined}
                aria-current={i === active ? "true" : undefined}
              >
                <span className="tnum">{c.index}</span> {c.title}
              </a>
            </li>
          ))}
        </ol>
        <p className="cert-rail-note">
          Gulir untuk melihat lembar berikutnya. Klik gambarnya kalau mau
          lihat ukuran penuh.
        </p>
      </aside>

      <ol className="cert-stack">
        {CERTS.map((c, i) => (
          <li
            key={c.id}
            id={c.id}
            ref={(el) => {
              sheetRefs.current[i] = el;
            }}
            className="cert-sheet"
            style={
              {
                "--i": i,
                "--tilt": ["-0.6deg", "0.5deg", "-0.4deg", "0.6deg"][i],
                zIndex: i + 1,
              } as React.CSSProperties
            }
          >
            <article className="cert-card">
              <span className="cert-tab tnum" aria-hidden="true">
                {c.index} · {c.publisher}
              </span>
              <figure>
                <a href={c.src} target="_blank" rel="noreferrer" aria-label={c.aria}>
                  <span className="cert-img">
                    <Image
                      src={c.src}
                      alt={c.alt}
                      width={c.width}
                      height={c.height}
                      sizes="(max-width: 1024px) 92vw, 700px"
                      className="h-auto w-full"
                    />
                  </span>
                </a>
                <figcaption className="cert-caption tnum">{c.caption}</figcaption>
              </figure>
              <div className="cert-text">
                <h3 className="cert-title display">{c.title}</h3>
                <p className="cert-accent tnum">{c.accent}</p>
                <p className="cert-desc">{c.desc}</p>
                <p className="cert-full">
                  <a href={c.src} target="_blank" rel="noreferrer" aria-label={c.aria}>
                    Lihat ukuran penuh <span aria-hidden="true">↗</span>
                  </a>
                </p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
