import Image from "next/image";
import OdometerClock from "@/components/OdometerClock";

/**
 * Karya sebagai interactive list dari niche_design_craft, dipilih
 * menggantikan stacking supaya tidak mengulang sertifikat: daftar
 * editorial bertipografi besar, thumbnail meluncur masuk dan judul
 * bergeser saat hover atau focus, tetapi seluruh isi selalu terlihat
 * di bawah judulnya. Tidak ada konten di balik hover atau drag,
 * paritas touch dan keyboard, 00:01 paling bawah dengan jam odometer
 * karena tidak ada screenshot aslinya.
 */

const PROJECTS = [
  {
    id: "proyek-mindspace",
    index: "01",
    name: "MindSpace",
    role: "Ketua tim, QA dan QC, video demo",
    status: "TECHCOMFEST, masih berlangsung",
  },
  {
    id: "proyek-hingo",
    index: "02",
    name: "Hingo",
    role: "Fullstack developer, proyek akhir mata kuliah",
    status: "Live di hingo.vercel.app",
  },
  {
    id: "proyek-zero-one",
    index: "03",
    name: "00:01",
    role: "Pemimpin tim, QA dan QC, demo",
    status: "Semifinalist STACK 2026",
  },
];

export default function ProjectList() {
  return (
    <ol className="proj-list mt-14">
        {/* 01 MindSpace */}
        <li
          id={PROJECTS[0].id}
          className="proj-row-item"
        >
          <article className="proj-article">
            <div className="proj-head">
              <span className="proj-index tnum" aria-hidden="true">01 / 03</span>
              <h3 className="proj-name display">MindSpace</h3>
                <span className="proj-thumb" aria-hidden="true">
                  <Image src="/images/mindspace-landing.png" alt="" width={360} height={240} sizes="180px" className="h-full w-full object-cover" />
                </span>
              <p className="proj-head-meta">
                <span>Ketua tim, QA dan QC, video demo</span>
                <span className="tnum">TECHCOMFEST, masih berlangsung</span>
              </p>
            </div>
            <div className="proj-grid">
              <div>
                <figure>
                  <div className="curtain work-img proj-img">
                    <Image
                      src="/images/mindspace-landing.png"
                      alt="Halaman depan MindSpace, dengan judul Find Your Rhythm, Not Just Your Deadline dan contoh ritme hari ini"
                      width={1422}
                      height={575}
                      sizes="(max-width: 1024px) 92vw, 460px"
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="proj-caption">
                    Tangkapan layar asli halaman depan MindSpace.
                  </figcaption>
                </figure>
                <figure className="mt-6 lg:ml-[10%]">
                  <div className="curtain work-img proj-img">
                    <Image
                      src="/images/mindspace-focus.png"
                      alt="Halaman Focus and Recovery MindSpace dengan timer fokus dua puluh lima menit"
                      width={2160}
                      height={1120}
                      sizes="(max-width: 1024px) 92vw, 420px"
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="proj-caption">
                    Focus and Recovery, ditangkap dari web aslinya.
                    Ringkasannya masih nol sesi.
                  </figcaption>
                </figure>
              </div>
              <div>
                                <p className="proj-meta">
                  Web lomba tim Duta Sawit, bersama Farhan dan Nobel.
                  <br />
                  TECHCOMFEST, masih berlangsung. Hasilnya belum diketahui.
                </p>
                <div className="proj-body">
                  <p>
                    Aplikasi produktivitas untuk mahasiswa. Dirancang supaya
                    rencana belajar menyesuaikan kondisi hari itu, bukan
                    memaksa jadwal yang sama setiap hari.
                  </p>
                  <p>
                    Aku ketua Duta Sawit sekaligus QA dan QC. Bagianku
                    memeriksa build Farhan dan menulis daftar perbaikan dengan
                    bukti per poin, dipisahkan antara yang sudah terverifikasi
                    dan yang belum sempat diuji lagi. Video demonya aku
                    siapkan sampai selesai pada 17 Desember 2026. Webnya
                    dibangun Farhan, desainnya dikerjakan Nobel.
                  </p>
                </div>
                <aside className="shift-note proj-note bg-paper p-5 font-mono text-[12.5px] leading-[1.9] text-ink shadow-[10px_12px_0_var(--soft-line)]">
                  <p className="font-medium">CATATAN SHIFT</p>
                  <p className="mt-3 border-t border-dashed border-soft pt-3">
                    <span className="note-line">Cek web menjelang tenggat</span>
                    <span className="note-line">Pisahkan bug yang terbukti dari yang baru dugaan</span>
                    <span className="note-line">Tulis daftar perbaikan yang bisa langsung dikerjakan</span>
                    <span className="note-line">Susun demo dari alur yang memang sudah jalan</span>
                  </p>
                  <p className="note-line mt-3 border-t border-dashed border-soft pt-3 text-accent">
                    Video final selesai
                    <br />
                    17 Desember 2026
                  </p>
                </aside>
              </div>
            </div>
          </article>
        </li>

        {/* 02 Hingo */}
        <li
          id={PROJECTS[1].id}
          className="proj-row-item"
        >
          <article className="proj-article">
            <div className="proj-head">
              <span className="proj-index tnum" aria-hidden="true">02 / 03</span>
              <h3 className="proj-name display">Hingo</h3>
                <span className="proj-thumb" aria-hidden="true">
                  <Image src="/images/hingo-beranda.png" alt="" width={360} height={240} sizes="180px" className="h-full w-full object-cover" />
                </span>
              <p className="proj-head-meta">
                <span>Fullstack developer, proyek akhir mata kuliah</span>
                <span className="tnum">Live di hingo.vercel.app</span>
              </p>
            </div>
            <div className="proj-grid">
              <div>
                <figure className="proj-hingo-main">
                  <div className="curtain work-img proj-img">
                    <Image
                      src="/images/hingo-beranda.png"
                      alt="Beranda Hingo dengan hero kuning titip jual RAM, SSD, dan GPU bekas"
                      width={1550}
                      height={1735}
                      sizes="(max-width: 1024px) 70vw, 360px"
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="proj-caption">
                    Beranda Hingo, ditangkap dari web aslinya.
                  </figcaption>
                </figure>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <figure>
                    <div className="curtain work-img proj-img">
                      <Image
                        src="/images/hingo-katalog.png"
                        alt="Katalog Hingo berisi sembilan barang RAM, SSD, dan GPU bekas dengan filter kategori"
                        width={1550}
                        height={1620}
                        sizes="(max-width: 1024px) 45vw, 220px"
                        className="h-auto w-full"
                      />
                    </div>
                    <figcaption className="proj-caption">
                      Katalognya, ditangkap dari web aslinya.
                    </figcaption>
                  </figure>
                  <figure>
                    <div className="curtain work-img proj-img">
                      <Image
                        src="/images/hingo-detail.png"
                        alt="Detail produk NVIDIA RTX 3060 12GB di Hingo seharga Rp4.250.000"
                        width={1550}
                        height={1885}
                        sizes="(max-width: 1024px) 45vw, 220px"
                        className="h-auto w-full"
                      />
                    </div>
                    <figcaption className="proj-caption">
                      Detail RTX 3060 12GB, ditangkap dari web aslinya.
                    </figcaption>
                  </figure>
                </div>
              </div>
              <div>
                <p className="proj-meta">
                  Dibangun memakai Antigravity. Live di{" "}
                  <a
                    href="https://hingo.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="proj-link"
                  >
                    hingo.vercel.app
                  </a>
                  .
                </p>
                <div className="proj-body">
                  <p>
                    Marketplace konsinyasi RAM, SSD, dan GPU bekas untuk
                    proyek akhir mata kuliah. Di sini aku fullstack
                    developernya, membangunnya memakai Antigravity. Barang
                    dititipkan, diuji dulu, baru tayang di katalog, dengan
                    garansi tujuh hari supaya pembeli tidak membeli kucing
                    dalam karung.
                  </p>
                  <p>
                    Katalognya berisi sembilan barang dengan filter kategori,
                    kondisi, dan harga. Ini proyek kuliah yang sudah live,
                    bukan toko yang sedang berjalan beneran. Ongkirnya masih
                    dummy dan foto produknya ilustrasi.
                  </p>
                </div>
                <p className="hinggo-flow proj-flow">
                  ajukan barang <span className="flow-arrow">→</span>{" "}
                  screening dan uji <span className="flow-arrow">→</span>{" "}
                  tayang di katalog <span className="flow-arrow">→</span>{" "}
                  dibayar setelah garansi 7 hari
                </p>
                <dl className="proj-dl">
                  {[
                    ["Kategori", "RAM, SSD, GPU"],
                    ["Garansi", "7 hari"],
                    ["Fee titip jual", "Rp10.000 atau 5 persen"],
                    ["Penitipan", "60 hari"],
                    ["Status", "live, proyek akhir mata kuliah"],
                  ].map(([k, v]) => (
                    <div key={k} className="hinggo-row proj-row">
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </article>
        </li>

        {/* 03 00:01, paling bawah */}
        <li
          id={PROJECTS[2].id}
          className="proj-row-item"
        >
          <article className="proj-article">
            <div className="proj-head">
              <span className="proj-index tnum" aria-hidden="true">03 / 03</span>
              <h3 className="proj-name display">00:01</h3>
                <span className="proj-thumb proj-thumb-clock" aria-hidden="true">00:01</span>
              <p className="proj-head-meta">
                <span>Pemimpin tim, QA dan QC, demo</span>
                <span className="tnum">Semifinalist STACK 2026</span>
              </p>
            </div>
            <div className="proj-grid">
              <div>
                <OdometerClock />
                <p className="proj-caption">
                  Jam odometer 23:59 menjadi 00:01, nama webnya. Bukan
                  tangkapan layar.
                </p>
              </div>
              <div>
                <p className="proj-meta">
                  Web lomba tim 23:59 Devs, bersama Naila Ayu Parapat dan
                  Muhammad Nabil Cahya Firdaus.
                  <br />
                  Semifinalist STACK 2026.
                </p>
                <div className="proj-body">
                  <p>
                    00:01 adalah nama webnya, platform untuk menemukan arah
                    karier lewat simulasi kerja. 23:59 Devs adalah nama
                    timnya.
                  </p>
                  <p>
                    Kami sampai semifinal STACK 2026, belum masuk final. Di
                    proyek ini aku memimpin tim bertiga, membagi pekerjaan,
                    memeriksa hasilnya, dan menyiapkan demonya.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </li>
      </ol>
  );
}
