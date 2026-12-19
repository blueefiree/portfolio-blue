/**
 * Latte art garis, digambar sendiri sebagai SVG.
 * Jalurnya digambar sekali oleh Motion.tsx saat hero masuk, lalu tenang.
 * Tanpa JavaScript gambarnya tetap tampil utuh.
 */
export default function LatteArt() {
  return (
    <svg
      className="latte-art"
      viewBox="0 0 238 220"
      role="img"
      aria-label="Gambar garis latte art di dalam cangkir, dilihat dari atas"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* bibir cangkir dan permukaan kopi */}
      <circle className="latte-path" cx="110" cy="110" r="96" stroke="var(--ink)" strokeWidth="2.5" />
      <circle className="latte-path" cx="110" cy="110" r="82" stroke="var(--caramel)" strokeWidth="2" />
      {/* gagang */}
      <path className="latte-path" d="M202 82 C228 92 228 128 202 138" stroke="var(--ink)" strokeWidth="2.5" />
      {/* batang rosetta, ditarik dari bawah ke atas seperti tuangan terakhir */}
      <path className="latte-path" d="M110 178 C108 140 112 90 110 44" stroke="var(--accent)" strokeWidth="3" />
      {/* daun rosetta, makin kecil ke atas */}
      <path className="latte-path" d="M110 162 C82 166 60 150 56 128 C80 126 100 138 110 162 Z" stroke="var(--accent)" strokeWidth="2.4" />
      <path className="latte-path" d="M110 162 C138 166 160 150 164 128 C140 126 120 138 110 162 Z" stroke="var(--accent)" strokeWidth="2.4" />
      <path className="latte-path" d="M110 132 C88 136 70 124 66 106 C86 104 102 112 110 132 Z" stroke="var(--caramel)" strokeWidth="2.4" />
      <path className="latte-path" d="M110 132 C132 136 150 124 154 106 C134 104 118 112 110 132 Z" stroke="var(--caramel)" strokeWidth="2.4" />
      <path className="latte-path" d="M110 104 C93 108 79 99 76 85 C91 83 104 89 110 104 Z" stroke="var(--accent)" strokeWidth="2.4" />
      <path className="latte-path" d="M110 104 C127 108 141 99 144 85 C129 83 116 89 110 104 Z" stroke="var(--accent)" strokeWidth="2.4" />
      {/* hati penutup di ujung tuangan */}
      <path
        className="latte-path"
        d="M110 78 C96 64 82 58 82 46 C82 36 92 31 100 36 C105 39 108 43 110 47 C112 43 115 39 120 36 C128 31 138 36 138 46 C138 58 124 64 110 78 Z"
        stroke="var(--caramel)"
        strokeWidth="2.8"
      />
    </svg>
  );
}
