/**
 * ============================================================================
 * KONFIGURASI KONTEN WEBSITE - WEDDING WISHES (PERSONAL DIGITAL SURPRISE)
 * ============================================================================
 * Edit teks, nama, tanggal, foto kenangan, dan musik latar di file ini
 * tanpa perlu mengubah kode HTML atau JavaScript utama.
 */

const WEDDING_CONFIG = {
  // Identitas Pengirim & Penerima
  senderName: "Linda",
  recipientName: "Teh Dira",

  // Informasi Mempelai & Tanggal Pernikahan
  couple: {
    bride: "Indira",
    groom: "Putra",
    connector: "&"
  },
  weddingDate: "Rabu, 16-12-2026",

  // SECTION 1: Opening Surprise
  opening: {
    scriptTitle: "Something Special For You",
    recipientPrefix: "Untuk",
    buttonText: "Open Your Surprise",
    hintText: "Klik tombol di atas untuk membuka hadiah kecil dariku"
  },

  // SECTION 2: Happy Wedding Hero
  hero: {
    eyebrow: "A Personal Wedding Gift",
    mainTitle: "HAPPY WEDDING",
    subtitle: "A Beautiful Beginning of a New Chapter",
    scrollHint: "Gulir ke bawah"
  },

  // SECTION 3: Personal Greeting (Sudut Pandang "Aku")
  greeting: {
    sectionLabel: "Ucapan Pribadi",
    typedHeadline: "Happy Wedding! 💐",
    paragraphs: [
      "Selamat ya, Teh Dira dan suami, atas pernikahannya. Ikut seneng deh denger kabarnya! Semoga semuanya dilancarkan sampai hari H.",
      "Semoga menjadi keluarga yang sakinah, mawaddah, warahmah, selalu diberi kebahagiaan, dan langgeng sampai maut memisahkan. 🤍"
    ],
    signatureSmall: "— Dari aku, teman kerjamu"
  },

  // SECTION 4: Personal Memory Gallery (Maksimal 4 Foto Kenangan)
  // Cara ganti foto:
  // 1. Simpan foto kamu di folder `assets/images/` (misal: foto-1.jpg, foto-2.jpg, dst.)
  // 2. Ubah nilai `src` di bawah sesuai nama file fotomu.
  gallery: {
    sectionLabel: "Kenangan Kita",
    title: "Our Little Memories",
    subtitle: "Empat potongan momen sederhana yang selalu bikin aku senyum kalau inget lagi.",
    memories: [
      {
        src: "assets/images/gambar1.jpeg",
        alt: "Kenangan kita saat sebelum siftnya dipisah",
        tag: "Memory 01",
        caption: "Momen terakhir foto-foto sebelum sift kita di pisah."
      },
      {
        src: "assets/images/gambar2.jpeg",
        alt: "momen yang kita buat untuk kenangan",
        tag: "Memory 02",
        caption: "foto ini jadi bukti kita pernah tertawa bersama."
      },
      {
        src: "assets/images/gambar3.jpeg",
        alt: "kenangan kita bareng sama",
        tag: "Memory 03",
        caption: "foto yang sengaja kita buat untuk jadi kenangan kita bersama."
      },
      {
        src: "assets/images/gambar4.jpeg",
        alt: "kenangan kita",
        tag: "Memory 04",
        caption: "foto ini menjadi bukti kita pernah senang, sedih bersama."
      }
    ]
  },

  // SECTION 5: A Personal Letter
  letter: {
    sectionLabel: "Surat Kecil",
    title: "A Little Letter From Me 💌",
    salutation: "Teteh,",
    paragraphs: [
      "Aku cuma mau bilang sekali lagi, selamat yaa, Teh! Seneng deh rasanya pernah punya kesempatan kerja bareng sama Teteh.",
      "Ada banyak cerita, obrolan, dan momen yang pernah kita lewati. Mulai dari momen kita di line bareng, Teteh yang sering ngasih tahu hal-hal yang sebelumnya aku nggak tahu, sampai ngajak aku ke perpustakaan sambil jajan. Hal-hal sederhana seperti itu ternyata bisa jadi kenangan yang menyenangkan.",
      "Buat aku, Teteh bukan cuma teman kerja, tapi juga seperti salah satu kakakku di pabrik. Terima kasih sudah menjadi bagian dari cerita kecil dalam perjalanan aku selama bekerja di sana.",
      "Sekarang, akan ada cerita baru yang Teteh mulai bersama seseorang yang Teteh pilih untuk menjadi pendamping hidup, menemani dari hari ini hingga maut yang memisahkan.",
      "Semoga dalam perjalanan nanti, Teteh tetap menjadi diri sendiri, tetap bahagia, dan tidak pernah kehilangan hal-hal kecil yang membuat Teteh tersenyum.",
      "Bahagia terus yaa, Teh! Semoga bukan cuma Teteh yang bahagia, tapi juga keluarga kecil yang nantinya Teteh bangun. 🤍"
    ]
  },

  // SECTION 6: My Prayers For You
  prayers: {
    sectionLabel: "Doa Terbaik",
    title: "My Prayers For You",
    subtitle: "Doa-doa tulus yang aku langitkan untuk langkah baru Teh Dira dan Putra.",
    items: [
      {
        icon: "sun",
        text: "Semoga selalu bahagia dalam menjalani kehidupan bersama."
      },
      {
        icon: "rings",
        text: "Semoga menjadi pasangan yang saling melengkapi."
      },
      {
        icon: "shield",
        text: "Semoga selalu diberikan kesabaran dan kekuatan."
      },
      {
        icon: "home",
        text: "Semoga rumah tangganya dipenuhi keberkahan."
      },
      {
        icon: "flower",
        text: "Semoga cinta dan kasih sayang selalu tumbuh setiap harinya."
      },
      {
        icon: "heart",
        text: "Semoga menjadi keluarga sakinah, mawaddah, warahmah."
      }
    ]
  },

  // SECTION 7: Final Message
  finalMessage: {
    quote: "May Your New Journey Be Filled With Endless Love and Happiness.",
    wish: "Selamat menempuh hidup baru. Semoga kebahagiaan selalu menyertai kalian berdua.",
    closingPrefix: "With Love,"
  },

  // Pengaturan Musik Latar
  // Cara ganti musik:
  // 1. Simpan file lagu (misal: `romantic-piano.mp3`) di folder `assets/music/`
  // 2. Ubah `src` di bawah menjadi `"assets/music/romantic-piano.mp3"`
  music: {
    src: "assets/music/wedding-melody.wav",
    title: "Romantic Melody",
    volume: 0.45
  }
};
