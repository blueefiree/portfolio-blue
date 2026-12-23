"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tombol mode berupa jam. Terang 23:59, gelap 00:01.
 * Saat ditekan, tema baru langsung menyebar dari titik tombol
 * seperti air merambat lewat View Transitions, tanpa jeda:
 * tepi gelombangnya berlekuk organik, bukan lingkaran ripple
 * yang rapi. Ditemani titik-titik percikan tinta hanya di dekat tombolnya saja:
 * tinta espresso saat menuju gelap, tinta putih saat kembali
 * ke terang. Jamnya berganti lewat 00:00 selama wipe berjalan.
 * Tanpa dukungan API itu, atau bila gerak dikurangi, tema
 * berganti seketika seperti sebelumnya, tanpa titik tinta.
 */

const WIPE_MS = 1150;
const DOT_COUNT = 28;
// Percikan tinta lokal saja: lahir dan memudar dalam radius ini
// dari titik klik/tengah tombol, tidak mengikuti gelombang wipe
// yang tetap menyebar ke seluruh layar.
const INK_RADIUS = 150;

type InkDot = {
  name: string;
  delay: number;
  duration: number;
  driftX: number;
  driftY: number;
};

/**
 * Keyframe clip-path polygon untuk penyebaran seperti air.
 * Tiap sudut punya faktor radius sendiri dari gabungan gelombang
 * sinus, dan fasenya bergeser selama animasi, jadi tepinya
 * berlekuk dan berubah bentuk seperti cairan merambat, bukan
 * lingkaran ripple sempurna. Jumlah titik sama di semua keyframe
 * supaya interpolasinya mulus. Frame terakhir radiusnya dilebihkan
 * supaya lekukan terdalam pun tetap menutup seluruh viewport.
 */
function waterSpreadKeyframes(x: number, y: number, cover: number) {
  const POINTS = 72;
  const FRAMES = 16;
  const p1 = Math.random() * Math.PI * 2;
  const p2 = Math.random() * Math.PI * 2;
  const p3 = Math.random() * Math.PI * 2;
  const frames: Keyframe[] = [];
  for (let f = 0; f < FRAMES; f++) {
    const t = f / (FRAMES - 1);
    // Ease-out lembut dihitung manual karena keyframe banyak:
    // berangkat halus, mengalir, lalu melambat panjang di akhir
    // seperti air kehilangan tenaga. Eksponen lebih landai dari
    // sebelumnya supaya penyebaran 1150ms terasa rata dan smooth,
    // bukan meloncat di awal lalu merayap.
    const eased = 1 - Math.pow(1 - t, 2.4);
    const base = Math.max(2, cover * 1.18 * eased);
    // Lekukan paling liar di tengah perjalanan, mereda di akhir
    // supaya penutupan viewport bersih tanpa sisa tepi.
    const amp = Math.sin(Math.min(t * 1.15, 1) * Math.PI) * 0.85 + 0.15;
    const pts: string[] = [];
    for (let i = 0; i < POINTS; i++) {
      const a = (i / POINTS) * Math.PI * 2;
      const wobble =
        0.17 * Math.sin(3 * a + p1 + t * 4.5) +
        0.11 * Math.sin(5 * a + p2 - t * 6.5) +
        0.07 * Math.sin(9 * a + p3 + t * 10);
      const rad = base * (1 + wobble * amp);
      pts.push(`${(x + Math.cos(a) * rad).toFixed(1)}px ${(y + Math.sin(a) * rad).toFixed(1)}px`);
    }
    frames.push({ clipPath: `polygon(${pts.join(", ")})`, offset: t });
  }
  return frames;
}

/**
 * Buat titik-titik tinta sebagai elemen bernama View Transition.
 * Snapshot transisi berada di lapisan teratas, jadi overlay DOM
 * biasa akan tertutup snapshot; elemen bernama mendapat pseudo
 * sendiri di atas root dan bisa dianimasikan seirama wipe.
 * Titik dibuat sinkron sebelum transisi dimulai supaya tidak
 * sempat terlihat sebelum snapshot lama diambil, lalu dibersihkan
 * dari DOM begitu wipe selesai.
 */
function spawnInkDots(x: number, y: number, dark: boolean) {
  const color = dark ? "#1d120c" : "#ffffff";
  // Tepi sangat tipis supaya titik tetap terbaca setelah gelombang
  // wipe melewatinya dan latar di belakangnya sudah sewarna tinta:
  // tinta putih di atas terang, tinta espresso di atas gelap.
  const edge = dark
    ? "0 0 0 1px rgb(233 241 244 / 0.18),0 2px 8px rgb(0 0 0 / 0.25)"
    : "0 0 0 1px rgb(37 22 14 / 0.14),0 2px 8px rgb(37 22 14 / 0.16)";
  const container = document.createElement("div");
  container.setAttribute("aria-hidden", "true");
  container.style.cssText =
    "position:fixed;inset:0;pointer-events:none;z-index:2147483647;";

  const style = document.createElement("style");
  const dots: InkDot[] = [];
  let css = "";

  for (let i = 0; i < DOT_COUNT; i++) {
    const angle = Math.random() * Math.PI * 2;
    // Jarak lahir dekat tombol saja, condong sedikit ke luar
    // supaya tidak menumpuk persis di atas tombolnya.
    const dist = 16 + Math.pow(Math.random(), 0.75) * (INK_RADIUS - 26);
    const cx = x + Math.cos(angle) * dist;
    const cy = y + Math.sin(angle) * dist;
    const size = 5 + Math.random() * 11;
    const name = `ink-dot-${i}`;

    const dot = document.createElement("span");
    const r = () => `${35 + Math.round(Math.random() * 30)}%`;
    dot.style.cssText =
      `position:fixed;left:${cx - size / 2}px;top:${cy - size / 2}px;` +
      `width:${size}px;height:${size}px;background:${color};` +
      `box-shadow:${edge};` +
      `border-radius:${r()} ${r()} ${r()} ${r()};` +
      `pointer-events:none;view-transition-name:${name};`;
    container.appendChild(dot);

    // Muncul bergantian cepat di sekitar tombol, membesar,
    // bergeser keluar sedikit, lalu memudar di tempat yang sama.
    // Drift dibatasi supaya titik terjauh pun tetap di dalam
    // radius percikan lokal.
    const delay = Math.random() * 280;
    const duration = Math.min(620 + Math.random() * 300, WIPE_MS + 80 - delay);
    const drift = Math.min(6 + Math.random() * 10, INK_RADIUS - dist);

    dots.push({
      name,
      delay,
      duration: Math.max(duration, 140),
      driftX: Math.cos(angle) * drift,
      driftY: Math.sin(angle) * drift,
    });
    css +=
      `::view-transition-group(${name}){z-index:10;animation:none;}` +
      `::view-transition-old(${name}){animation:none;opacity:0;}` +
      `::view-transition-new(${name}){animation:none;mix-blend-mode:normal;transform-origin:center;}`;
  }

  style.textContent = css;
  document.head.appendChild(style);
  document.body.appendChild(container);

  return {
    animate() {
      const root = document.documentElement;
      for (const d of dots) {
        root.animate(
          [
            { transform: "translate(0, 0) scale(0)", opacity: 0 },
            { transform: `translate(${d.driftX * 0.4}px, ${d.driftY * 0.4}px) scale(1)`, opacity: 1, offset: 0.22 },
            { transform: `translate(${d.driftX * 0.75}px, ${d.driftY * 0.75}px) scale(0.9)`, opacity: 0.9, offset: 0.62 },
            { transform: `translate(${d.driftX}px, ${d.driftY}px) scale(0.55)`, opacity: 0 },
          ],
          {
            duration: d.duration,
            delay: d.delay,
            easing: "cubic-bezier(.22, 1, .36, 1)",
            fill: "both",
            // Animasikan pseudo new di dalam group, bukan group-nya:
            // transform group membawa posisi titik, menimpanya akan
            // memindahkan semua titik ke pojok kiri atas.
            pseudoElement: `::view-transition-new(${d.name})`,
          },
        );
      }
    },
    cleanup() {
      container.remove();
      style.remove();
    },
  };
}

export default function ClockToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  const [shown, setShown] = useState<string | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const d = document.documentElement.dataset.theme === "dark";
    setDark(d);
    setShown(d ? "00:01" : "23:59");
    return () => timers.current.forEach(clearTimeout);
  }, []);

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const next = !(document.documentElement.dataset.theme === "dark");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const steps = next ? ["00:00", "00:01"] : ["00:00", "23:59"];
    // Titik asal wipe: posisi klik, atau tengah tombol untuk keyboard.
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || r.left + r.width / 2;
    const y = e.clientY || r.top + r.height / 2;
    const apply = () => {
      document.documentElement.dataset.theme = next ? "dark" : "light";
      try { localStorage.setItem("blue-theme", next ? "dark" : "light"); } catch {}
      setDark(next);
    };
    const applyWithWipe = () => {
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> };
      };
      if (calm || !doc.startViewTransition) { apply(); return; }
      const root = document.documentElement;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );
      const ink = spawnInkDots(x, y, next);
      root.classList.add("theme-wipe");
      const vt = doc.startViewTransition(apply);
      vt.ready.then(() => {
        root.animate(waterSpreadKeyframes(x, y, radius), {
          duration: WIPE_MS,
          easing: "linear",
          fill: "both",
          pseudoElement: "::view-transition-new(root)",
        });
        ink.animate();
      }).catch(() => {});
      vt.finished.finally(() => {
        root.classList.remove("theme-wipe");
        ink.cleanup();
      });
    };
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (calm) { setShown(steps[1]); apply(); return; }
    // Wipe mulai seketika saat ditekan, persis video referensi:
    // tema baru menyebar dari toggle seperti tinta, perlahan
    // 1150ms. Jam lewat 00:00 di awal wipe lalu tiba di tujuan
    // menjelang akhir wipe.
    setShown(steps[0]);
    applyWithWipe();
    timers.current.push(setTimeout(() => setShown(steps[1]), 850));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "00:01, ganti ke mode terang" : "23:59, ganti ke mode gelap"}
      className="clock-btn border-[1.5px] border-line min-h-11 px-3 font-mono text-[13px] tabular-nums"
    >
      {shown === null
        ? <><span className="clock-light">23:59</span><span className="clock-dark">00:01</span></>
        : <span key={shown} className="clock-roll">{shown}</span>}
    </button>
  );
}
