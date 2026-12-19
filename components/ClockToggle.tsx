"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tombol mode berupa jam. Terang 23:59, gelap 00:01.
 * Saat ditekan, menitnya benar benar berganti lewat 00:00,
 * angkanya bergeser masuk seperti jam digital.
 */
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

  function toggle() {
    const next = !(document.documentElement.dataset.theme === "dark");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const steps = next ? ["00:00", "00:01"] : ["00:00", "23:59"];
    const apply = () => {
      document.documentElement.dataset.theme = next ? "dark" : "light";
      try { localStorage.setItem("blue-theme", next ? "dark" : "light"); } catch {}
      setDark(next);
    };
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (calm) { setShown(steps[1]); apply(); return; }
    setShown(steps[0]);
    timers.current.push(setTimeout(() => { setShown(steps[1]); apply(); }, 340));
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
