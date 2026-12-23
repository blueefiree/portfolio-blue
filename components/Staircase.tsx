"use client";

import { useEffect, useRef } from "react";

/**
 * Anak tangga dekoratif di tepi atas dan bawah footer.
 * Meluncur masuk sekali saat footer terlihat; tanpa JS atau
 * reduced motion, tangga tampil statis terbentuk penuh.
 */
export default function Staircase({ side }: { side: "top" | "bottom" }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("stairs-in");
      return;
    }
    el.classList.add("stairs-armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("stairs-in");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={`stairs stairs-${side}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="stair" style={{ "--i": i } as React.CSSProperties} />
      ))}
    </div>
  );
}
