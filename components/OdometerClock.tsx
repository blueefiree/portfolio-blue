"use client";

import { useLayoutEffect, useRef, useState } from "react";

/**
 * Jam besar 00:01 sebagai odometer: tiap digit bergulir maju dari
 * 23:59, menit terakhir sebelum tengah malam, sampai 00:01.
 * Tanpa JavaScript atau bila gerak dikurangi, yang tampil langsung
 * 00:01. Nilai akhir dibaca screen reader lewat aria-label.
 */
const FROM = [2, 3, 5, 9];
const TO = [0, 0, 0, 1];

function strip(from: number, to: number): number[] {
  const out = [from];
  let d = from;
  while (d !== to) {
    d = (d + 1) % 10;
    out.push(d);
  }
  return out;
}

export default function OdometerClock() {
  const ref = useRef<HTMLHeadingElement>(null);
  // "final" keadaan awal dan tanpa gerak, "start" posisi 23:59,
  // "rolled" sudah bergulir ke 00:01.
  const [phase, setPhase] = useState<"final" | "start" | "rolled">("final");

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPhase("start");
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((en) => en.isIntersecting)) {
          setPhase("rolled");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cols = FROM.map((from, i) => {
    const digits = strip(from, TO[i]);
    const steps = phase === "start" ? 0 : digits.length - 1;
    return (
      <span key={i} className="odo-col" aria-hidden="true">
        <span
          className="odo-strip"
          style={{
            transform: `translateY(${-steps * 0.82}em)`,
            transitionDelay: phase === "rolled" ? `${i * 40}ms` : "0ms",
            transitionDuration: phase === "start" ? "0ms" : undefined,
          }}
        >
          {digits.map((d, j) => (
            <span key={j} className="odo-digit">{d}</span>
          ))}
        </span>
      </span>
    );
  });

  return (
    <h3
      ref={ref}
      aria-label="00:01"
      className="big-clock display text-[clamp(5rem,14vw,11rem)] leading-[.82]"
    >
      {cols[0]}{cols[1]}
      <span className="clock-colon" aria-hidden="true">:</span>
      {cols[2]}{cols[3]}
    </h3>
  );
}
