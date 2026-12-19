import Link from "next/link";
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[1240px] flex-col justify-center px-5 sm:px-8 lg:px-12">
      <h1 className="display text-[clamp(5rem,18vw,13rem)]">00<span className="text-accent">:</span>00</h1>
      <p className="mt-6 max-w-[440px] text-[17px] leading-relaxed">
        Halaman ini tidak ada. Mungkin sudah lewat, mungkin memang tidak pernah dibuat.
      </p>
      <p className="mt-8 text-sm font-bold">
        <Link className="nav-link text-accent" href="/">Kembali ke depan</Link>
      </p>
    </main>
  );
}
