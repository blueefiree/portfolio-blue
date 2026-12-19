# Portofolio Blue

Web portofolio Helmi Ismono. Next.js App Router, TypeScript, Tailwind CSS,
GSAP, ScrollTrigger, dan Lenis untuk gerak yang hidup tapi terarah. Statis
sepenuhnya. 

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Untuk memeriksa hasil produksi:

```bash
npm run build
npm run start
```

## Mengganti foto dan tautan

Semua ada di satu file, `data/site.ts`.

Foto tunggal. Taruh foto asli di `public/images/blue.jpg`, lalu ubah
`photo: null` menjadi `photo: "/images/blue.jpg"`. Rasio selnya 3 banding 4,
jadi foto tegak paling enak. Foto di kafe atau saat kerja bareng tim jauh
lebih bagus daripada foto stok.

Tautan kontak. GitHub sudah terisi. Email, LinkedIn, Instagram, WhatsApp,
dan CV masih `null` karena belum dikonfirmasi untuk dipublikasikan. Selama
`null`, tautannya tidak dirender sama sekali, jadi tidak ada tombol palsu.
Isi saja alamatnya bila sudah siap. CV bisa ditaruh di `public/` lalu diisi
misalnya `"/cv-helmi-ismono.pdf"`.

## Potret reaktif, mata mengikuti kursor

Komponennya sudah siap di `components/ReactivePortrait.tsx`. Mekanismenya
sederhana dan tanpa 3D. Gambar ditukar mengikuti arah kursor, lalu sesekali
diganti gambar berkedip. Sekarang, karena foto posenya belum ada, sel foto
hanya bergeser sangat halus. Tidak ada wajah buatan.

Bila Blue mau efek penuhnya, siapkan sepuluh foto asli dengan kamera dan
cahaya yang tidak berubah sama sekali. Duduk diam, badan dan kepala jangan
bergerak, yang bergerak hanya mata dan sedikit arah pandang. Posenya tengah,
kiri, kanan, atas, bawah, atas kiri, atas kanan, bawah kiri, bawah kanan,
dan mata terpejam. Cara paling gampang adalah merekam video pendek dari
tripod atau tumpukan buku, lalu mengambil frame terbaik tiap arah. Potong
semuanya dengan ukuran dan posisi yang persis sama, rasio 3 banding 4,
lebar sekitar 900 piksel sudah cukup. Taruh di `public/images/poses/`, lalu
isi `photoPoses` di `data/site.ts`. Tidak perlu mengubah komponennya.

Gerak ini mati sendiri di layar sentuh dan bila pengguna menyalakan
pengurangan gerak di sistemnya.

## Desain

Palet espresso dan langit. Terang memakai latar `#E9F1F4`, tinta `#25160E`,
aksen `#145C86`. Gelap memakai latar `#1D120C`, teks `#E9F1F4`, aksen
`#8EC8E8`. Karamel `#C88A4B` hanya muncul sedikit. Tombol ganti mode berupa
jam, 23:59 untuk terang dan 00:01 untuk gelap. Pilihan disimpan dan
kunjungan pertama mengikuti preferensi sistem.

Fontnya Archivo, dengan IBM Plex Mono hanya untuk jam dan catatan shift.
Sengaja tidak ada gradien, kaca buram, kartu seragam, label kapital kecil di
tiap judul, nomor hiasan, statistik karangan, skill bar, preloader, atau
fade up yang sama di semua bagian.

Geraknya banyak tapi tiap gerak punya alasan. Judul BARISTA DI KAFE. QA DI TIM.
masuk dari masker baris, latte art SVG menggambar dirinya sekali, ticker kata
nyata yang berhenti saat disentuh kursor, tirai dan parallax kecil pada
tangkapan layar, catatan shift yang dicetak baris demi baris, jam 00:01 yang
berdenyut, tombol mode yang melewati 00:00, dan jam kecil di pojok yang
berjalan dari 23:59 ke 00:01 mengikuti guliran. Semua mati bila gerak
dikurangi, dan isi tetap utuh tanpa JavaScript.

## Fakta proyek

MindSpace adalah nama web lomba TECHCOMFEST, Duta Sawit nama timnya.
Statusnya masih berlangsung dan hasilnya belum diketahui. Blue ketua
tim sekaligus QA dan QC, Farhan membangun webnya, Nobel desainnya. 00:01 adalah
nama web lomba, 23:59 Devs nama timnya, hasilnya semifinalist STACK 2026.
Hinggo proyek di luar dua lomba itu. Lokasi publik cukup Semarang, Central
Java, Indonesia, dan pekerjaan cukup ditulis part time sebagai barista.

## Aset

Dua tangkapan layar MindSpace asli ada di `public/images/`. Hinggo
ditampilkan lewat tulisan dan alur statusnya, 00:01 ditampilkan
tipografis.

## Vercel dan Supabase

Vercel tinggal mengimpor repo ini setelah repo GitHub dibuat. Framework
Next.js akan terdeteksi sendiri, perintah build `npm run build`, tidak ada
environment variable yang dibutuhkan untuk versi sekarang.

Supabase sengaja tidak dipasang. Portofolio ini statis dan tidak menyimpan data di server. Yang disimpan hanya pilihan mode terang atau gelap di browser pengunjung. Supabase baru perlu bila Blue mau formulir kontak yang pesannya
tersimpan, atau CMS untuk mengubah proyek tanpa menyentuh kode. Bila nanti
dipakai, kuncinya masuk environment variable di Vercel, jangan pernah masuk
repo.

## Struktur

`app/` halaman, layout, 404, dan gaya global. `components/` tombol jam,
gerak, dan potret reaktif. `data/site.ts` identitas dan tautan.
`public/images/` tangkapan layar asli. `preview/` screenshot pemeriksaan
desktop dan mobile, terang dan gelap.
