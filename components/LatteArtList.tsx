"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Latte art sebagai shuffle stack dari niche_design_craft:
 * tumpukan kartu foto yang dikocok tombol Acak, kartu depan besar,
 * kartu belakang miring tipis berlapis. Isinya foto saja, tanpa
 * nama pola dan tanpa nomor. Semua foto terjangkau tombol
 * Sebelumnya/Berikutnya dan titik indikator, klik kartu depan
 * membuka ukuran penuh. Reduced motion ganti instan.
 * Semua foto tuangan Blue sendiri, bukan stok.
 */

const PHOTOS = [
  { src: "/images/latte-rosetta-cokelat-garis-halus.jpg", alt: "Latte art cokelat dengan garis halus simetris di cangkir putih bergagang pink, hasil tuangan Blue" },
  { src: "/images/latte-rosetta-pink.jpg", alt: "Latte art putih di atas minuman pink taro dalam cangkir bergagang pink, hasil tuangan Blue" },
  { src: "/images/latte-tulip-pink.jpg", alt: "Latte art putih berlapis di atas minuman pink taro, hasil tuangan Blue" },
  { src: "/images/latte-tulip-cokelat.jpg", alt: "Latte art cokelat dengan kelopak susu di tengah cangkir, hasil tuangan Blue" },
  { src: "/images/latte-rosetta-cokelat-cup-gelap.jpg", alt: "Latte art cokelat di dalam cup gelap, hasil tuangan Blue" },
  { src: "/images/latte-tulip-cokelat-bergelombang.jpg", alt: "Latte art cokelat dengan garis susu bergelombang, hasil tuangan Blue" },
  { src: "/images/latte-heart.jpg", alt: "Latte art pola hati di permukaan kopi susu, hasil tuangan Blue" },
  { src: "/images/latte-tulip-cokelat-cup-putih.jpg", alt: "Latte art cokelat di cup putih bergagang pink di atas meja kayu, hasil tuangan Blue" },
  { src: "/images/latte-tulip-cokelat-bertumpuk.jpg", alt: "Latte art cokelat bertumpuk di cup putih bergagang pink, hasil tuangan Blue" },
  { src: "/images/latte-heart-besar-gelas.jpg", alt: "Latte art hati besar di permukaan minuman dalam gelas, hasil tuangan Blue" },
];

export default function LatteArtList() {
  const [order, setOrder] = useState(() => PHOTOS.map((_, i) => i));

  const shuffle = () => {
    setOrder((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      if (next[0] === prev[0]) [next[0], next[1]] = [next[1], next[0]];
      return next;
    });
  };

  const step = (dir: 1 | -1) => {
    setOrder((prev) =>
      dir === 1 ? [...prev.slice(1), prev[0]] : [prev[prev.length - 1], ...prev.slice(0, -1)],
    );
  };

  const bringToFront = (photoIndex: number) => {
    setOrder((prev) => [photoIndex, ...prev.filter((i) => i !== photoIndex)]);
  };

  return (
    <div className="latte-wrap">
      <div className="latte-stack" role="group" aria-label="Tumpukan foto latte art hasil tuangan Blue">
        {PHOTOS.map((photo, photoIndex) => {
          const pos = order.indexOf(photoIndex);
          const front = pos === 0;
          return (
            <div
              key={photo.src}
              className="latte-card"
              data-pos={Math.min(pos, 4)}
              style={{ zIndex: PHOTOS.length - pos, transitionDelay: `${Math.min(pos, 4) * 45}ms` }}
              aria-hidden={!front}
            >
              {front ? (
                <a
                  href={photo.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Buka foto latte art ini ukuran penuh"
                  className="latte-card-link"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={900}
                    height={1125}
                    sizes="(max-width: 768px) 88vw, 520px"
                    className="latte-card-photo"
                    priority={photoIndex === 0}
                  />
                </a>
              ) : (
                <Image
                  src={photo.src}
                  alt=""
                  width={900}
                  height={1125}
                  sizes="(max-width: 768px) 88vw, 520px"
                  className="latte-card-photo"
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="latte-controls">
        <button type="button" className="latte-btn" onClick={() => step(-1)} aria-label="Foto sebelumnya">
          ←
        </button>
        <button type="button" className="latte-btn latte-btn-shuffle" onClick={shuffle}>
          Acak
        </button>
        <button type="button" className="latte-btn" onClick={() => step(1)} aria-label="Foto berikutnya">
          →
        </button>
      </div>

      <div className="latte-dots" role="group" aria-label="Pilih foto latte art">
        {PHOTOS.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            className="latte-dot"
            data-active={order[0] === i}
            aria-label={`Lihat foto latte art ke-${i + 1} dari ${PHOTOS.length}`}
            aria-current={order[0] === i}
            onClick={() => bringToFront(i)}
          />
        ))}
      </div>
    </div>
  );
}
