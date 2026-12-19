"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Banyak gerak, tiap gerak punya alasan.
 * Hero masuk berurutan, latte art menggambar dirinya, ticker kata nyata,
 * tirai screenshot, catatan shift dicetak baris demi baris, jam besar
 * berdenyut, dan jam kecil di pojok yang berjalan dari 23:59 ke 00:01
 * mengikuti guliran. Semua mati bila gerak dikurangi, dan tidak ada isi
 * yang disembunyikan dari CSS, jadi halaman utuh tanpa JavaScript.
 */
export default function Motion() {
  const clockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const small = window.innerWidth < 768;
    const amp = small ? 0.55 : 1; // mobile lebih ringan

    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, anchors: true });
    let raf = 0;
    const loop = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    lenis.on("scroll", ScrollTrigger.update);

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      /* Kemajuan gulir dan jam kecil 23:59 menuju 00:01 */
      gsap.to(".scroll-progress", {
        scaleX: 1, ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });
      ScrollTrigger.create({
        start: 0, end: "max",
        onUpdate: (self) => {
          const el = clockRef.current;
          if (!el) return;
          // dua menit halaman: 23:59:00 sampai 00:01:00
          const total = Math.round(self.progress * 120);
          const base = 23 * 3600 + 59 * 60 + total;
          const h = Math.floor(base / 3600) % 24;
          const m = Math.floor((base % 3600) / 60);
          const sec = base % 60;
          el.textContent = [h, m, sec].map((n) => String(n).padStart(2, "0")).join(":");
        },
      });

      /* Hero */
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-name", { x: -34 * amp, opacity: 0, duration: 0.7 }, 0)
        .from(".line-inner", { yPercent: 115, duration: 1.1, stagger: 0.14 }, 0.1)
        .from(".hero-photo", { x: 64 * amp, y: 24, rotate: 2.5, opacity: 0, duration: 1.05 }, 0.35)
        .from(".hero-rest", { y: 26 * amp, opacity: 0, duration: 0.85, stagger: 0.12 }, 0.6);

      /* Latte art menggambar dirinya sekali, lalu tenang */
      document.querySelectorAll<SVGGeometryElement>(".latte-path").forEach((path, i) => {
        const len = path.getTotalLength();
        gsap.fromTo(path,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: i < 3 ? 1.2 : 0.85, ease: "power2.inOut", delay: 0.75 + i * 0.16 });
      });
      gsap.to(".latte-art", {
        rotate: 6, ease: "none",
        scrollTrigger: { trigger: ".latte-art", start: "top 90%", end: "bottom top", scrub: 0.8 },
      });

      /* Judul bagian bergeser masuk dari kiri, bukan fade up seragam */
      gsap.utils.toArray<HTMLElement>(".sec-title").forEach((el) => {
        gsap.from(el, {
          x: -56 * amp, opacity: 0, duration: 0.95, ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      /* Tirai screenshot terbuka, gambarnya parallax kecil */
      gsap.utils.toArray<HTMLElement>(".curtain").forEach((el) => {
        gsap.fromTo(el,
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "power4.inOut",
            scrollTrigger: { trigger: el, start: "top 84%" } });
        const img = el.querySelector("img");
        if (img) gsap.fromTo(img, { yPercent: -2.5 * amp }, {
          yPercent: 2.5 * amp, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });

      /* Catatan shift keluar seperti dicetak */
      if (document.querySelector(".shift-note")) {
        const note = gsap.timeline({
          scrollTrigger: { trigger: ".shift-note", start: "top 84%" },
        });
        note.fromTo(".shift-note", { rotate: 3, y: 44 * amp, clipPath: "inset(0% 0% 100% 0%)" },
            { rotate: 0.7, y: 0, clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.out" })
          .from(".note-line", { opacity: 0, x: -14, duration: 0.45, stagger: 0.22, ease: "power2.out" }, "-=0.35");
      }

      /* Hinggo: alur lalu rincian barang berurutan */
      gsap.from(".hinggo-flow", {
        opacity: 0, letterSpacing: "0.14em", duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ".hinggo-flow", start: "top 88%" },
      });
      gsap.from(".hinggo-row", {
        x: 42 * amp, opacity: 0, duration: 0.7, stagger: 0.14, ease: "power3.out",
        scrollTrigger: { trigger: ".hinggo-row", start: "top 90%" },
      });

      /* Jam besar: angka jatuh masuk seperti menit berganti */
      if (document.querySelector(".big-clock")) {
        gsap.from(".clock-digit", {
          yPercent: -72, opacity: 0, duration: 0.85, stagger: 0.13, ease: "bounce.out",
          scrollTrigger: { trigger: ".big-clock", start: "top 82%" },
        });
        gsap.fromTo(".big-clock", { xPercent: 3 * amp }, {
          xPercent: 0, ease: "none",
          scrollTrigger: { trigger: ".big-clock", start: "top bottom", end: "top 40%", scrub: 0.6 },
        });
      }

      /* Cara kerja: tiga kolom dari arah berbeda */
      const dirs = [{ x: -52, y: 0 }, { x: 0, y: 56 }, { x: 52, y: 0 }];
      gsap.utils.toArray<HTMLElement>(".way-col").forEach((el, i) => {
        gsap.from(el, {
          x: dirs[i % 3].x * amp, y: dirs[i % 3].y * amp, opacity: 0,
          duration: 0.95, delay: i * 0.1, ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.from(".about-copy p", {
        y: 30 * amp, opacity: 0, duration: 0.8, stagger: 0.18, ease: "power3.out",
        scrollTrigger: { trigger: ".about-copy", start: "top 86%" },
      });

      /* Footer: tipografi naik dari masker, lebih berani */
      gsap.from(".footer-line", {
        yPercent: 118, rotate: 2, duration: 1.15, stagger: 0.16, ease: "power4.out",
        scrollTrigger: { trigger: "#kontak", start: "top 82%" },
      });
      gsap.from(".footer-rest", {
        y: 34 * amp, opacity: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: "#kontak", start: "top 62%" },
      });
    });

    return () => { cancelAnimationFrame(raf); lenis.destroy(); ctx.revert(); };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div ref={clockRef} className="scroll-clock" aria-hidden="true">23:59:00</div>
    </>
  );
}
