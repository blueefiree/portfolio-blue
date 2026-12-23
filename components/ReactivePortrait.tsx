"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { site, photoPoses } from "@/data/site";

type Dir = Exclude<keyof NonNullable<typeof photoPoses>, "blink">;

/**
 * Potret reaktif tanpa 3D.
 * Bila rangkaian foto pose asli sudah diisi di data/site.ts, gambar
 * ditukar mengikuti arah kursor dan sesekali berkedip. Bila belum ada,
 * sel foto tetap berupa bidang tegas yang bergeser sangat halus.
 * Tidak ada wajah buatan. Diam di mobile dan saat gerak dikurangi.
 */
export default function ReactivePortrait() {
  const ref = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const [dir, setDir] = useState<Dir>("center");
  const [blink, setBlink] = useState(false);
  const [head, setHead] = useState({ rx: 0, ry: 0, rz: 0, x: 0, y: 0 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    let frame = 0;
    function onMove(e: PointerEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
        const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
        setShift({
          x: Math.max(-13, Math.min(13, dx * 30)),
          y: Math.max(-10, Math.min(10, dy * 22)),
        });
        const px = e.clientX - (r.left + r.width / 2);
        const py = e.clientY - (r.top + r.height / 2);
        const sectors = ["right","downRight","down","downLeft","left","upLeft","up","upRight"] as const;
        setDir(Math.hypot(px, py) < 56 ? "center"
          : sectors[Math.round((((Math.atan2(py, px) * 180) / Math.PI) + 360) % 360 / 45) % 8]);
      });
    }
    window.addEventListener("pointermove", onMove, { passive: true });

    let timer: ReturnType<typeof setTimeout>;
    let inner: ReturnType<typeof setTimeout>;
    const schedule = () => {
      timer = setTimeout(() => {
        setBlink(true);
        inner = setTimeout(() => { setBlink(false); schedule(); }, 140);
      }, 3200 + Math.random() * 2800);
    };
    if (photoPoses) schedule();

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame); clearTimeout(timer); clearTimeout(inner);
    };
  }, []);

  if (photoPoses) {
    return (
      <div ref={ref} className="relative aspect-[3/4] overflow-hidden" style={{ background: "var(--photo-bg)" }}>
        {(Object.entries(photoPoses) as [keyof typeof photoPoses, string][]).map(([k, src]) => (
          <Image key={k} src={src} alt={k === "center" ? "Helmi Ismono" : ""} aria-hidden={k !== "center"}
            fill sizes="(max-width: 768px) 70vw, 320px" priority={k === "center"}
            loading={k === "center" ? undefined : "eager"}
            className={`object-cover ${k === (blink ? "blink" : dir) ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
    );
  }
  if (site.photo) {
    // Hanya kepala patung yang menoleh mengikuti kursor di atas foto,
    // badan dan toga diam. Layer kepala dan badan transparan terpisah,
    // tumpang tindih di leher, titik putar di pangkal leher.
    // Hanya pointer fine dan tanpa reduced motion, dicek saat gerak.
    const onHead = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!window.matchMedia("(pointer: fine)").matches) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      setHead({ rx: -py * 8, ry: px * 12, rz: px * 5, x: px * 7, y: py * 4 });
    };
    const offHead = () => setHead({ rx: 0, ry: 0, rz: 0, x: 0, y: 0 });
    return (
      <div
        ref={ref}
        className="hero-statue-wrap relative aspect-[5/4]"
        style={{ background: "var(--bg)" }}
        onPointerMove={onHead}
        onPointerLeave={offHead}
      >
        <Image src="/images/blue-greek-statue-body.webp" alt="" aria-hidden fill sizes="(max-width: 768px) 92vw, 400px" className="object-cover" priority />
        <Image
          src="/images/blue-greek-statue-head.webp"
          alt="Helmi Ismono sebagai patung marmer gelap retak gaya mitologi Yunani, mata tertutup kain dan karangan laurel emas"
          fill
          sizes="(max-width: 768px) 92vw, 400px"
          className="hero-head object-cover"
          style={{ transform: `translate(${head.x}px, ${head.y}px) rotateX(${head.rx}deg) rotateY(${head.ry}deg) rotate(${head.rz}deg)` }}
          priority
        />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="relative aspect-[3/4] overflow-hidden"
      style={{ background: "var(--photo-bg)", color: "var(--photo-ink)", boxShadow: `${-shift.x * 1.2 + 10}px ${-shift.y * 1.2 + 12}px 0 var(--soft-line)`, transition: "box-shadow .18s cubic-bezier(.22,1,.36,1)" }}
    >
      <div
        className="absolute inset-4 border-[1.5px] border-current opacity-70"
        style={{ transform: `translate(${shift.x}px, ${shift.y}px) rotate(${shift.x * 0.06}deg)`, transition: "transform .14s cubic-bezier(.22,1,.36,1)" }}
      />
      <div
        className="absolute h-3 w-3 rounded-full"
        style={{
          background: "var(--caramel)", left: "50%", top: "38%",
          transform: `translate(calc(-50% + ${shift.x * 3.4}px), calc(-50% + ${shift.y * 3.4}px))`,
          transition: "transform .14s cubic-bezier(.22,1,.36,1)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="font-mono text-[13px]">23:59</p>
        <p className="mt-2 text-[15px] font-bold leading-snug">Foto asli Blue<br />akan tinggal di sini.</p>
        <p className="mt-2 text-[12.5px] leading-relaxed opacity-80">Di kafe atau saat kerja bareng tim. Bukan stok, bukan wajah buatan.</p>
      </div>
    </div>
  );
}
