import Image from "next/image";
import ClockToggle from "@/components/ClockToggle";
import ReactivePortrait from "@/components/ReactivePortrait";
import LatteArt from "@/components/LatteArt";
import { contactLinks } from "@/data/site";

const wrap = "mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12";

export default function Home() {
  return (
    <>
      <header className={`${wrap} flex items-center justify-between gap-4 py-5`}>
        <a href="#atas" className="text-[15px] font-extrabold tracking-tight">
          Helmi Ismono
        </a>
        <nav aria-label="Utama" className="flex items-center gap-5 text-[13.5px] font-semibold sm:gap-8 sm:text-sm">
          <a className="nav-link hidden min-h-11 items-center sm:inline-flex" href="#karya">Karya</a>
          <a className="nav-link hidden min-h-11 items-center sm:inline-flex" href="#tentang">Tentang</a>
          <a className="nav-link inline-flex min-h-11 items-center" href="#kontak">Kontak</a>
          <ClockToggle />
        </nav>
      </header>
      <main>

      {/* Hero */}
      <section id="atas" className={`${wrap} pt-8 sm:pt-14`}>
        <div className="grid items-start gap-10 md:grid-cols-[1fr_300px] lg:grid-cols-[1fr_340px] lg:gap-16">
          <div className="@container">
            <p className="hero-name mb-5 text-[17px] font-extrabold tracking-tight sm:text-lg">
              Helmi Ismono, dipanggil Blue.
            </p>
            <h1 className="display text-[clamp(2.6rem,15.5cqw,7.25rem)]">
              <span className="line-mask"><span className="line-inner">BARISTA</span></span>{" "}
              <span className="line-mask"><span className="line-inner">DI KAFE.</span></span>{" "}
              <span className="line-mask"><span className="line-inner text-accent">QA DI TIM.</span></span>
            </h1>
            <p className="hero-rest mt-8 max-w-[560px] text-[17px] leading-[1.65] sm:text-lg">
              Aku developer di Semarang, Central Java, Indonesia. Aku
              memimpin 23:59 Devs, tim di balik web lomba 00:01, dan bekerja part
              time sebagai barista. Di
              proyek web, pekerjaanku paling sering soal arah produk, QA dan
              QC, serta demo. Aku menulis temuan dengan buktinya dan bilang
              terus terang bagian mana yang belum beres.
            </p>
            <p className="hero-rest mt-6 flex flex-wrap gap-x-7 gap-y-2 text-sm font-bold">
              <a className="nav-link inline-flex min-h-11 items-center text-accent underline decoration-2 underline-offset-4" href="#karya">Lihat karyaku</a>
              <a className="nav-link inline-flex min-h-11 items-center underline decoration-2 underline-offset-4" href="#cara-kerja">Cara aku bekerja</a>
            </p>
            <div className="hero-rest mt-10 flex items-center gap-5">
              <div className="w-[132px] shrink-0 sm:w-[156px]"><LatteArt /></div>
              <p className="max-w-[240px] font-mono text-[12px] leading-[1.8] text-muted">
                Tuangan terakhir menentukan gambarnya. Pemeriksaan terakhir menentukan kirimannya.
              </p>
            </div>
          </div>
          <div className="hero-photo w-full max-w-[340px]">
            <ReactivePortrait />
            <p className="mt-2.5 text-xs text-muted">Semarang, Central Java, Indonesia.</p>
          </div>
        </div>
      </section>


      {/* Ticker kata nyata, berhenti saat kursor di atasnya */}
      <div className="ticker mt-20 border-y-[1.5px] border-line py-3" aria-label="Duta Sawit, 23:59 Devs, MindSpace, Hinggo, 00:01, Semarang">
        <div className="ticker-track display text-2xl sm:text-3xl">
          {[0,1].map((n) => (
            <span key={n} className="ticker-set" aria-hidden={n === 1}>
              {["Duta Sawit","23:59 Devs","MindSpace","Hinggo","00:01","Semarang","QA dan QC","Latte art"].map((w) => (
                <span key={w} className="ticker-word">{w}<span className="ticker-dot" aria-hidden="true" /></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Karya */}
      <section id="karya" className={`${wrap} pt-16 sm:pt-20`}>
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-t-[3px] border-line pt-5">
          <h2 className="sec-title display text-5xl sm:text-7xl">Karya</h2>
          <p className="max-w-[300px] text-sm leading-relaxed text-muted">
            Tiga proyek dengan peran yang berbeda. Peranku aku tulis di
            tiap proyek.
          </p>
        </div>

        {/* MindSpace, yang paling besar */}
        <article className="mt-14">
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_290px] lg:gap-14">
            <div>
              <figure>
                <div className="curtain work-img border border-soft">
                <Image
                  src="/images/mindspace-landing.png"
                  alt="Halaman depan MindSpace, dengan judul Find Your Rhythm, Not Just Your Deadline dan contoh ritme hari ini"
                  width={1422}
                  height={575}
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className="parallax-img h-auto w-full"
                />
                </div>
                <figcaption className="mt-2.5 text-xs text-muted">
                  Tangkapan layar asli halaman depan MindSpace.
                </figcaption>
              </figure>
            </div>
            <aside className="shift-note bg-paper p-5 font-mono text-[12.5px] leading-[1.9] text-ink shadow-[10px_12px_0_var(--soft-line)] lg:mt-16">
              <p className="font-medium">CATATAN SHIFT</p>
              <p className="mt-3 border-t border-dashed border-soft pt-3">
                <span className="note-line">Cek web menjelang tenggat</span>
                <span className="note-line">Pisahkan bug yang terbukti dari yang baru dugaan</span>
                <span className="note-line">Tulis daftar perbaikan yang bisa langsung dikerjakan</span>
                <span className="note-line">Susun demo dari alur yang memang sudah jalan</span>
              </p>
              <p className="note-line mt-3 border-t border-dashed border-soft pt-3 text-accent">
                Video final selesai<br />17 Desember 2026
              </p>
            </aside>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1.15fr] md:gap-16">
            <div>
              <h3 className="sec-title display text-4xl sm:text-6xl">MindSpace</h3>
              <p className="mt-4 text-sm font-bold text-accent">
                Ketua tim, QA dan QC, video demo
              </p>
              <p className="mt-1.5 text-sm text-muted">
                Web lomba tim Duta Sawit, bersama Farhan dan Nobel.<br />
                TECHCOMFEST, masih berlangsung. Hasilnya belum diketahui.
              </p>
            </div>
            <div className="space-y-4 text-[16px] leading-[1.7]">
              <p>
                Aplikasi produktivitas untuk mahasiswa. Dirancang supaya
                rencana belajar menyesuaikan kondisi hari itu, bukan memaksa
                jadwal yang sama setiap hari.
              </p>
              <p>
                Aku ketua Duta Sawit sekaligus QA dan QC. Bagianku memeriksa
                build Farhan dan menulis
                daftar perbaikan dengan bukti per poin, dipisahkan antara yang
                sudah terverifikasi dan yang belum sempat diuji lagi. Video
                demonya aku siapkan sampai selesai pada 17 Desember 2026.
                Webnya dibangun Farhan, desainnya dikerjakan Nobel.
              </p>
            </div>
          </div>

          <figure className="mt-12 md:ml-[12%]">
            <div className="curtain work-img border border-soft">
              <Image
                src="/images/mindspace-focus.png"
                alt="Halaman Focus and Recovery MindSpace dengan timer fokus dua puluh lima menit"
                width={2160}
                height={1120}
                sizes="(max-width: 768px) 100vw, 900px"
                className="parallax-img h-auto w-full"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-muted">
              Focus and Recovery, ditangkap dari web aslinya. Ringkasannya
              masih nol sesi.
            </figcaption>
          </figure>
        </article>

        {/* Hinggo dan 00:01, sengaja tidak seragam */}
        <div className="mt-28 grid gap-16 border-t border-soft pt-14 md:grid-cols-[.82fr_1.18fr] md:gap-16">
          <article className="hinggo">
            <h3 className="sec-title display text-4xl sm:text-5xl">Hinggo</h3>
            <p className="mt-4 text-sm font-bold text-accent">Arah produk dan pengembangan web</p>
            <p className="mt-5 text-[16px] leading-[1.7]">
              Marketplace konsinyasi untuk komponen dan periferal komputer
              bekas, masih dalam pengerjaan. Alur yang dirancang, barang
              dititipkan, diuji dulu, baru dijual, dengan garansi tujuh hari
              supaya pembeli tidak membeli kucing dalam karung.
            </p>
            <p className="mt-4 text-[16px] leading-[1.7]">
              Di PRD, alur status barangnya ditulis rinci. Desainnya
              mengikuti Figma, logikanya mengikuti PRD. Proyek ini masih
              dikerjakan. Belum live, belum ada penggunanya.
            </p>
            <p className="hinggo-flow mt-7 font-mono text-[12.5px] leading-[2]">
              dititipkan <span className="text-accent">→</span> diuji <span className="text-accent">→</span> tayang <span className="text-accent">→</span> ditahan pembeli <span className="text-accent">→</span> terjual atau kembali
            </p>
            <dl className="mt-7 space-y-0 font-mono text-[12.5px]">
              {[
                ["Kategori awal", "RAM, SSD, GPU"],
                ["Garansi", "7 hari"],
                ["Barang", "diuji sebelum dijual"],
                ["Status", "masih dikerjakan"],
              ].map(([k, v]) => (
                <div key={k} className="hinggo-row flex justify-between gap-6 border-t border-soft py-2.5">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </article>

          <article className="md:pt-8">
            <h3 className="big-clock display text-[clamp(5rem,14vw,11rem)] leading-[.82]">
              <span className="clock-digit">0</span><span className="clock-digit">0</span><span className="clock-colon text-accent">:</span><span className="clock-digit">0</span><span className="clock-digit">1</span>
            </h3>
            <p className="mt-6 text-sm font-bold text-accent">
              Pemimpin tim, QA dan QC, demo
            </p>
            <p className="mt-1.5 text-sm text-muted">
              Web lomba tim 23:59 Devs, bersama Naila Ayu Parapat dan
              Muhammad Nabil Cahya Firdaus.<br />
              Semifinalist STACK 2026.
            </p>
            <div className="mt-6 max-w-[560px] space-y-4 text-[16px] leading-[1.7]">
              <p>
                00:01 adalah nama webnya, platform untuk menemukan arah
                karier lewat simulasi kerja. 23:59 Devs adalah nama timnya.
              </p>
              <p>
                Kami sampai semifinal STACK 2026, belum masuk final. Di
                proyek ini aku memimpin tim bertiga, membagi pekerjaan,
                memeriksa hasilnya, dan menyiapkan demonya.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Cara kerja */}
      <section id="cara-kerja" className={`${wrap} pt-24 sm:pt-32`}>
        <h2 className="sec-title display border-t-[3px] border-line pt-5 text-5xl sm:text-7xl">
          Cara aku<br />bekerja
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-12">
          <div className="way-col md:col-span-5" data-way="0">
            <h3 className="text-xl font-extrabold tracking-tight">Bukti dulu, baru kesimpulan</h3>
            <p className="mt-3 text-[16px] leading-[1.7]">
              Waktu memeriksa MindSpace, tiap bug aku tulis dengan buktinya dan
              aku pisahkan yang sudah terverifikasi dari yang belum sempat
              diuji lagi. Kalau temuanku ternyata salah, aku cabut. Daftar yang
              basi tidak boleh terkirim ke teman satu tim.
            </p>
          </div>
          <div className="way-col md:col-span-4" data-way="1">
            <h3 className="text-xl font-extrabold tracking-tight">Daftar basi tidak dikirim</h3>
            <p className="mt-3 text-[16px] leading-[1.7]">
              Pernah empat dari lima poin daftar perbaikan MindSpace ternyata
              sudah dikerjakan Farhan malam sebelumnya. Daftar itu tidak jadi
              kukirim. Aku cek ulang webnya, tandai yang sudah beres, baru
              susun daftar yang baru.
            </p>
          </div>
          <div className="way-col md:col-span-3" data-way="2">
            <h3 className="text-xl font-extrabold tracking-tight">Alat yang kupakai</h3>
            <p className="mt-3 text-[15px] leading-[1.9] text-muted">
              Next.js dan TypeScript<br />
              Tailwind CSS<br />
              Supabase, bersama tim<br />
              Figma<br />
              VS Code dan Cline<br />
              GitHub dan Vercel
            </p>
          </div>
        </div>
      </section>

      {/* Tentang */}
      <section id="tentang" className={`${wrap} pt-24 sm:pt-32`}>
        <div className="grid gap-10 border-t border-soft pt-12 md:grid-cols-[.7fr_1.3fr] md:gap-16">
          <h2 className="sec-title display text-5xl sm:text-6xl">Di luar<br />layar</h2>
          <div className="about-copy max-w-[620px] space-y-4 text-[17px] leading-[1.7]">
            <p>
              Aku bekerja part time sebagai barista.
            </p>
            <p>
              Pekerjaan itu mengajariku satu hal yang kepakai juga di produk.
              Kalau ada yang salah, yang merasakannya orang lain, jadi lebih
              baik ketahuan olehku duluan.
            </p>
          </div>
        </div>
      </section>

      </main>

      {/* Kontak */}
      <footer id="kontak" className="mt-24 sm:mt-32" style={{ background: "var(--footer-bg)", color: "var(--footer-ink)" }}>
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className="display text-[clamp(2.6rem,8vw,6.5rem)]">
            <span className="line-mask"><span className="footer-line">Mau ngobrol soal</span></span>
            <span className="line-mask"><span className="footer-line">produk, atau kopi?</span></span>
          </h2>
          <div className="footer-rest mt-12 flex flex-wrap items-end justify-between gap-8">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-base font-bold">
              {contactLinks.map((l) => (
                <li key={l.label}>
                  <a className="nav-link inline-flex min-h-11 items-center underline decoration-2 underline-offset-4" href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="font-mono text-[12.5px] leading-relaxed opacity-85">
              Helmi Ismono, Blue<br />Semarang, Central Java, Indonesia
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
