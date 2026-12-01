# Wedding Wishes – Personal Digital Surprise 💐

Website hadiah digital pribadi dari **Linda** untuk **Teh Dira** (`Indira & Putra`), dirancang dengan nuansa *Elegant Romantic*, *Modern Minimalist*, dan *Personal Wedding Surprise*.

> **Catatan Konsep**: Website ini murni hadiah dan ucapan pribadi menggunakan sudut pandang *"aku"*, bukan undangan pernikahan maupun kumpulan ucapan kolektif.

## Struktur Folder

```text
HappyWedding_TehDiraa/
├── index.html          # Halaman utama (Section 1–7, Lightbox, kontrol musik & back-to-top)
├── style.css           # Tema Ivory/Cream/Soft Beige/Champagne Gold/Warm Brown & animasi
├── script.js           # Interaksi amplop, musik latar, typing effect, galeri lightbox, confetti
├── config.js           # Pusat pengaturan seluruh teks, nama, tanggal, foto, doa & musik
├── assets/
│   ├── images/         # 4 placeholder foto kenangan (memory-1.svg s/d memory-4.svg)
│   ├── music/          # Musik latar bawaan (wedding-melody.wav)
│   └── fonts/          # CSS catatan font lokal opsional
└── README.md
```

## Cara Mengganti Konten dengan Mudah

Semua teks, nama, doa, foto, dan musik cukup diubah melalui file **`config.js`**:

1. **Mengganti Nama & Tanggal**:
   Ubah `senderName`, `recipientName`, `couple`, dan `weddingDate` di `config.js`.
2. **Mengganti 4 Foto Kenangan**:
   - Simpan 4 foto kenangan kamu (format `.jpg`, `.jpeg`, `.png`, atau `.webp`) ke folder `assets/images/`.
   - Buka `config.js`, lalu ubah bagian `gallery.memories` pada properti `src` dan `caption` sesuai fotomu.
3. **Mengganti Musik Latar**:
   - Simpan file musik favorit (misalnya `lagu-romantis.mp3`) ke folder `assets/music/`.
   - Ubah `music.src` di `config.js` menjadi `"assets/music/lagu-romantis.mp3"`.
   - Musik hanya mulai diputar setelah penerima mengklik amplop / tombol **"Open Your Surprise"**, dan tersedia tombol **Musik: ON/OFF** di pojok kanan atas.
4. **Mengedit Ucapan, Surat Pribadi, & Doa**:
   - Ubah array `greeting.paragraphs`, `letter.paragraphs`, dan `prayers.items` di `config.js`.

## Cara Menjalankan di Lokal

Buka langsung `index.html` di browser, atau jalankan server statis lokal (misal `npx serve .` / VS Code Live Server) untuk pengalaman terbaik.
