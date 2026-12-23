import ClockToggle from "@/components/ClockToggle";
import ReactivePortrait from "@/components/ReactivePortrait";
import LatteArt from "@/components/LatteArt";
import ProjectList from "@/components/ProjectList";
import LatteArtList from "@/components/LatteArtList";
import CertStack from "@/components/CertStack";
import Staircase from "@/components/Staircase";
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
          <a className="nav-link hidden min-h-11 items-center sm:inline-flex" href="#penghargaan">Penghargaan</a>
          <a className="nav-link hidden min-h-11 items-center sm:inline-flex" href="#tentang">Tentang</a>
          <a className="nav-link inline-flex min-h-11 items-center" href="#kontak">Kontak</a>
          <ClockToggle />
        </nav>
      </header>
      <main>

      {/* Hero */}
      <section id="atas" className={`${wrap} pt-8 sm:pt-14`}>
        <div className="grid items-start gap-10 md:grid-cols-[1fr_340px] lg:grid-cols-[1fr_400px] lg:gap-14">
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
              Aku mahasiswa Teknik Informatika di UNNES, Semarang, Central
              Java, Indonesia. Di luar kuliah, aku bekerja part time sebagai
              barista, dan di proyek web aku juga bisa berperan sebagai
              fullstack developer.
            </p>
            <p className="hero-rest mt-6 flex flex-wrap gap-x-7 gap-y-2 text-sm font-bold">
              <a className="cta-main nav-link inline-flex min-h-11 items-center text-accent underline decoration-2 underline-offset-4" href="#karya">Lihat karyaku</a>
              <a className="nav-link inline-flex min-h-11 items-center underline decoration-2 underline-offset-4" href="#cara-kerja">Cara aku bekerja</a>
            </p>
            <div className="hero-rest mt-10 flex items-center gap-5">
              <div className="w-[132px] shrink-0 sm:w-[156px]"><LatteArt /></div>
              <p className="max-w-[240px] font-mono text-[12px] leading-[1.8] text-muted">
                Tuangan terakhir menentukan gambarnya. Pemeriksaan terakhir menentukan kirimannya.
              </p>
            </div>
          </div>
          <div className="hero-photo w-full max-w-[420px] md:mt-10">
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

        <ProjectList />
      </section>

      {/* Latte art */}
      <section id="latte-art" className={`${wrap} pt-24 sm:pt-32`}>
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-t-[3px] border-line pt-5">
          <h2 className="sec-title display text-5xl sm:text-7xl">Latte art</h2>
          <p className="max-w-[300px] text-sm leading-relaxed text-muted">
            Sepuluh tuangan asliku sebagai barista part time.
            Klik fotonya kalau mau lihat ukuran penuh.
          </p>
        </div>

        <LatteArtList />
      </section>

      {/* Penghargaan dan sertifikat */}
      <section id="penghargaan" className={`${wrap} pt-24 sm:pt-32`}>
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-t-[3px] border-line pt-5">
          <h2 className="sec-title display text-5xl sm:text-7xl">Penghargaan</h2>
          <p className="max-w-[300px] text-sm leading-relaxed text-muted">
            Sertifikat aslinya. Klik gambarnya kalau mau lihat ukuran penuh.
          </p>
        </div>

        <CertStack />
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
        <Staircase side="top" />
        <div className={`${wrap} py-14 sm:py-20`}>
          <p className="mb-8 flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] font-semibold uppercase tracking-[0.18em]">
            <span>Last order · Pesanan terakhir</span>
            <span className="tabular-nums">
              <span className="shift-light">23:59 · shift barista</span>
              <span className="shift-dark">00:01 · shift QA</span>
            </span>
          </p>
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
          <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-current/25 pt-4 font-mono text-[12.5px]">
            <nav aria-label="Indeks footer" className="flex flex-wrap gap-x-6">
              <a className="nav-link inline-flex min-h-11 items-center" href="#karya">Proyek</a>
              <a className="nav-link inline-flex min-h-11 items-center" href="#penghargaan">Penghargaan</a>
              {contactLinks.map((l) => (
                <a key={l.label} className="nav-link inline-flex min-h-11 items-center" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
              ))}
            </nav>
            <p className="flex flex-wrap items-center gap-x-6">
              <span className="tabular-nums">© 2026 Helmi Ismono</span>
              <a className="nav-link inline-flex min-h-11 items-center" href="#atas">Kembali ke atas ↑</a>
            </p>
          </div>
        </div>
        <Staircase side="bottom" />
      </footer>
    </>
  );
}
