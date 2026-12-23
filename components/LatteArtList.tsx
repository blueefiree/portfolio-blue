import Image from "next/image";

/**
 * Latte art sebagai interactive list dari niche_design_craft:
 * tipografi pola oversized, nomor tabular, thumbnail meluncur masuk
 * dan judul bergeser saat hover atau focus di desktop. Foto utama
 * dan teks selalu terlihat di bawah judul, terjangkau scroll,
 * keyboard, dan tap. Klik foto membuka ukuran penuh.
 * Semua foto tuangan Blue sendiri, bukan stok.
 */

const POURS = [
  {
    index: "01",
    pattern: "ROSETTA",
    note: "Cokelat, garis paling rapi",
    src: "/images/latte-rosetta-cokelat-garis-halus.jpg",
    alt: "Latte art rosetta cokelat dengan garis halus simetris di cangkir putih bergagang pink, hasil tuangan Blue",
    width: 3024,
    height: 4032,
  },
  {
    index: "02",
    pattern: "ROSETTA",
    note: "Pink taro, susu putih di atas warna taro",
    src: "/images/latte-rosetta-pink.jpg",
    alt: "Latte art rosetta putih di atas minuman pink taro dalam cangkir bergagang pink, hasil tuangan Blue",
    width: 3024,
    height: 4032,
  },
  {
    index: "03",
    pattern: "TULIP",
    note: "Pink taro, lapisan hati bertumpuk",
    src: "/images/latte-tulip-pink.jpg",
    alt: "Latte art tulip putih berlapis di atas minuman pink taro, hasil tuangan Blue",
    width: 3024,
    height: 4032,
  },
  {
    index: "04",
    pattern: "TULIP",
    note: "Cokelat, kelopak di tengah cangkir",
    src: "/images/latte-tulip-cokelat.jpg",
    alt: "Latte art tulip cokelat dengan kelopak susu di tengah cangkir, hasil tuangan Blue",
    width: 3024,
    height: 4032,
  },
  {
    index: "05",
    pattern: "ROSETTA",
    note: "Cokelat di cup gelap",
    src: "/images/latte-rosetta-cokelat-cup-gelap.jpg",
    alt: "Latte art rosetta cokelat di dalam cup gelap, hasil tuangan Blue",
    width: 3024,
    height: 4032,
  },
  {
    index: "06",
    pattern: "TULIP",
    note: "Cokelat, garisnya bergelombang",
    src: "/images/latte-tulip-cokelat-bergelombang.jpg",
    alt: "Latte art tulip cokelat dengan garis susu bergelombang, hasil tuangan Blue",
    width: 3024,
    height: 4032,
  },
  {
    index: "07",
    pattern: "HEART",
    note: "Hati sederhana di permukaan kopi susu",
    src: "/images/latte-heart.jpg",
    alt: "Latte art pola heart di permukaan kopi susu, hasil tuangan Blue",
    width: 1024,
    height: 866,
  },
  {
    index: "08",
    pattern: "TULIP",
    note: "Cokelat, cup putih gagang pink di meja kayu",
    src: "/images/latte-tulip-cokelat-cup-putih.jpg",
    alt: "Latte art tulip cokelat di cup putih bergagang pink di atas meja kayu, hasil tuangan Blue",
    width: 3024,
    height: 4032,
  },
  {
    index: "09",
    pattern: "TULIP",
    note: "Cokelat bertumpuk, cup putih gagang pink",
    src: "/images/latte-tulip-cokelat-bertumpuk.jpg",
    alt: "Latte art tulip cokelat bertumpuk di cup putih bergagang pink, hasil tuangan Blue",
    width: 3024,
    height: 4032,
  },
  {
    index: "10",
    pattern: "HEART",
    note: "Heart besar di gelas",
    src: "/images/latte-heart-besar-gelas.jpg",
    alt: "Latte art heart besar di permukaan minuman dalam gelas, hasil tuangan Blue",
    width: 3024,
    height: 4032,
  },
];

export default function LatteArtList() {
  return (
    <div className="latte-wrap">
      <div className="latte-open">
        <figure className="latte-poster">
          <a href="/images/kolase-latte-art-blue.jpg" target="_blank" rel="noreferrer" aria-label="Buka kolase latte art Blue ukuran penuh">
            <Image
              src="/images/kolase-latte-art-blue.jpg"
              alt="Poster kolase tujuh dari sepuluh latte art hasil tuangan Blue, rosetta cokelat paling besar, rosetta pink kedua, lima lainnya berjajar di bawah"
              width={1800}
              height={2400}
              sizes="(max-width: 768px) 92vw, 380px"
              className="h-auto w-full"
            />
          </a>
          <figcaption className="latte-caption">
            Poster kolase tujuh dari sepuluh tuangan. Klik kalau mau lihat ukuran penuh.
          </figcaption>
        </figure>
        <div className="latte-open-copy">
          <p className="latte-lede">
            Sepuluh pola dari tanganku sendiri selama bekerja part time
            sebagai barista. Rosetta, tulip, dan heart, dituang satu
            per satu, bukan foto stok.
          </p>
          <p className="latte-open-note">
            Tuangan terakhir menentukan gambarnya. Di sini gambarnya
            kubiarkan bicara apa adanya, termasuk yang garisnya belum
            serapi yang lain.
          </p>
          <p className="latte-count tnum" aria-hidden="true">
            01 — 10 · ROSETTA · TULIP · HEART
          </p>
        </div>
      </div>

      <ol className="latte-list">
        {POURS.map((pour, i) => (
          <li key={pour.index} className={`latte-row latte-row-${i % 3}`}>
            <article>
              <div className="latte-head">
                <span className="latte-index tnum" aria-hidden="true">
                  {pour.index} / 10
                </span>
                <h3 className="latte-name display">{pour.pattern}</h3>
                <span className="latte-thumb" aria-hidden="true">
                  <Image
                    src={pour.src}
                    alt=""
                    width={360}
                    height={270}
                    sizes="168px"
                    className="h-full w-full object-cover"
                  />
                </span>
                <p className="latte-meta">{pour.note}</p>
              </div>
              <figure className="latte-figure">
                <a
                  href={pour.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Buka foto latte art ${pour.pattern.toLowerCase()} nomor ${pour.index} ukuran penuh`}
                  className="latte-photo-link"
                >
                  <Image
                    src={pour.src}
                    alt={pour.alt}
                    width={pour.width}
                    height={pour.height}
                    sizes="(max-width: 768px) 92vw, 560px"
                    className="latte-photo"
                  />
                </a>
                <figcaption className="latte-caption">
                  <span className="tnum">{pour.index}</span> · {pour.note}.
                  Hasil tuangan Blue.
                </figcaption>
              </figure>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
