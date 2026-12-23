// Bahasa Indonesia. Ditulis ulang untuk pembaca Indonesia, bukan terjemahan kata per kata.
const id = {
  nav: {
    home: "Beranda",
    services: "Layanan",
    portfolio: "Karya",
    about: "Tentang",
    contact: "Mulai proyek",
    toggleMenu: "Buka atau tutup menu",
  },

  footer: {
    desc: "Software house di Bogor yang membuat platform web, sistem kasir dan sistem tagihan untuk bisnis yang sedang tumbuh.",
    copyright: "© 2026 PT Agilix Tech. Hak cipta dilindungi.",
    company: "Perusahaan",
    process: "Cara kami bekerja",
    connect: "Kontak",
    legal: "Legal",
    privacy: "Kebijakan privasi",
    terms: "Syarat & ketentuan",
  },

  home: {
    heroTitle: "Kami membuat software yang dipakai bisnis setiap hari.",
    heroDesc:
      "Agilix merancang dan membangun platform web — dari kasir multi-outlet sampai tagihan langganan — lalu tetap mendampingi supaya sistemnya terus berjalan.",
    heroStart: "Mulai proyek",
    heroWork: "Lihat karya kami",
    heroStageLabel: "Tampilan Agilix POS dan Agilix Console, keduanya sudah dipakai sehari-hari",

    stackTitle: "Teknologi yang kami pakai",

    workTitle: "Sudah jalan di lapangan, bukan sekadar presentasi",
    workDesc:
      "Dua produk yang kami rancang, bangun dan masih kami kelola. Kasir membuka shift di yang satu; yang lain menagih setiap tenant yang memakainya.",
    workMore: "Semua proyek",
    workRead: "Baca studi kasus",

    servicesTitle: "Yang kami kerjakan",
    servicesDesc:
      "Satu tim dari sketsa pertama sampai server produksi, jadi tidak ada yang tercecer antara desain, kode dan hosting.",
    servicesMore: "Detail layanan",

    processTitle: "Dari brief sampai go-live dalam delapan tahap",
    processDesc:
      "Setiap proyek melewati jalur yang sama, dan pembayaran mengikuti pekerjaan yang sudah Anda setujui — bukan lamanya waktu.",

    ctaTitle: "Punya sistem yang perlu dibuat atau dibenahi?",
    ctaDesc: "Ceritakan apa yang harus dikerjakan sistemnya. Kami balas dengan pertanyaan atau perkiraan awal.",
    ctaBtn: "Mulai proyek",
    ctaAlt: "Chat di WhatsApp",
  },

  serviceList: [
    {
      key: "web",
      title: "Platform web",
      desc: "Aplikasi bisnis, dashboard dan SaaS multi-tenant dengan Next.js dan Node — cepat dibuka dan mudah dikembangkan.",
      items: ["SaaS multi-tenant", "Dashboard admin", "Website perusahaan", "Integrasi API"],
    },
    {
      key: "pos",
      title: "Kasir & operasional",
      desc: "Kasir, shift, stok dan laporan keuangan sesuai PSAK untuk F&B dan retail, berapa pun outlet Anda.",
      items: ["POS multi-outlet", "Stok & inventori", "Laporan keuangan"],
    },
    {
      key: "design",
      title: "Desain produk & UI",
      desc: "Tampilan yang bisa dipelajari staf Anda dalam satu sore, dengan design system supaya layar baru tetap konsisten.",
      items: ["Alur UX", "Design system", "Prototipe"],
    },
    {
      key: "cloud",
      title: "Cloud & DevOps",
      desc: "Deployment berbasis container, pipeline CI, backup dan monitoring di penyedia cloud pilihan Anda.",
      items: ["Docker", "CI/CD", "Backup"],
    },
    {
      key: "care",
      title: "Perawatan & dukungan",
      desc: "Patch keamanan, pemantauan uptime dan akses langsung ke engineer yang menulis kodenya.",
      items: ["Monitoring", "Patching", "SLA"],
    },
  ],

  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Laravel",
    "PostgreSQL",
    "MySQL",
    "Prisma",
    "Redis",
    "Docker",
    "Tailwind CSS",
    "React Native",
    "AWS",
    "NextAuth.js",
  ],

  sectors: {
    title: "Dibuat untuk",
    list: ["Kafe & restoran", "Toko retail", "Bisnis multi-outlet", "Penyedia SaaS", "UMKM yang sedang tumbuh"],
  },

  services: {
    title: "Layanan untuk sistem yang menopang bisnis Anda",
    subtitle:
      "Desain, pengembangan, hosting dan dukungan dari satu tim. Ambil satu bagian saja, atau serahkan semuanya ke kami.",
    stepsTitle: "Bagaimana proyek dimulai",
    stepsDesc: "Empat minggu pertama di sebagian besar proyek, sebelum jadwal pengerjaan penuh berjalan.",
    steps: [
      { title: "Konsultasi", desc: "Kami memetakan alur kerja, pengguna dan batasan Anda, lalu menyepakati seperti apa hasil yang berhasil." },
      { title: "Desain", desc: "Rencana arsitektur dan prototipe yang bisa diklik, ditinjau bersama orang yang nanti memakainya." },
      { title: "Pengembangan", desc: "Sprint pendek dengan link staging yang bisa Anda buka kapan saja, diuji sambil jalan." },
      { title: "Peluncuran", desc: "Deploy ke produksi, migrasi data, pelatihan dan monitoring sejak hari pertama." },
    ],
    ctaTitle: "Belum yakin butuh layanan yang mana?",
    ctaDesc: "Ceritakan saja masalahnya. Kami jelaskan cara kami menanganinya dan kira-kira biayanya.",
  },

  portfolio: {
    title: "Karya",
    subtitle:
      "Sistem yang kami rancang, bangun dan masih kami kelola. Masing-masing berawal dari obrolan tentang masalah bisnis yang nyata.",
    filterAll: "Semua",
    viewDetails: "Baca studi kasus",
    ctaTitle: "Sedang merencanakan proyek?",
    ctaDesc: "Ceritakan apa yang ingin Anda bangun, nanti kami hubungi kembali.",
    ctaBtn: "Mulai proyek",
  },

  about: {
    title: "Tim engineering kecil yang menuntaskan proyek dan tetap mendampingi",
    subtitle:
      "Agilix adalah software house di Bogor. Kami membangun dan mengelola platform web untuk bisnis yang butuh sistemnya jalan setiap hari — di meja kasir, di kantor dan di lapangan.",
    missionTitle: "Misi",
    missionDesc:
      "Mengubah cara kerja sebuah bisnis menjadi software yang andal, jelas dipakai dan murah dirawat.",
    visionTitle: "Visi",
    visionDesc:
      "Menjadi mitra teknologi yang dipertahankan bisnis Indonesia bertahun-tahun, karena sistemnya terus bekerja.",
    valuesTitle: "Yang kami pegang",
    values: [
      {
        title: "Dibuat untuk dirawat",
        desc: "Arsitektur yang jelas, kode bertipe dan pengujian, supaya perubahan berikutnya semurah yang pertama.",
      },
      {
        title: "Dibayar per tahap",
        desc: "Ruang lingkup dikunci sebelum mulai dan setiap pembayaran menyusul persetujuan, jadi Anda selalu tahu posisi proyek.",
      },
      {
        title: "Aman sejak awal",
        desc: "Hak akses per peran, jejak audit dan koneksi terenkripsi masuk di sprint pertama, bukan tambahan belakangan.",
      },
    ],
  },

  contact: {
    title: "Ceritakan apa yang perlu dibangun",
    subtitle: "Kirim gambaran singkat proyek atau masalahnya, dan kami balas lewat email.",

    formTitle: "Kirim pesan",
    labelName: "Nama lengkap",
    placeholderName: "Nama Anda",
    labelEmail: "Email kantor",
    placeholderEmail: "anda@perusahaan.com",
    labelSubject: "Subjek",
    placeholderSubject: "mis. kasir untuk tiga outlet",
    labelMessage: "Pesan",
    placeholderMessage: "Sistemnya harus bisa apa, siapa yang memakai, dan kapan dibutuhkan?",
    submitBtn: "Kirim pesan",
    sendingBtn: "Mengirim…",
    successMsg: "Pesan terkirim. Kami akan membalas ke email yang Anda isi.",
    errorFallback: "Pesan gagal terkirim. Periksa koneksi lalu coba lagi, atau email kami langsung.",

    infoTitle: "Kantor",
    locationLabel: "Alamat",
    locationValue: "Komp. Inkopad, Kec. Tajurhalang\nKab. Bogor 16320",
    emailLabel: "Email",
    emailValue: "agilixsan@gmail.com",
    phoneLabel: "Telepon & WhatsApp",
    phoneValue: "0895324435347",

    milestoneTitle: "Bagaimana proyek berjalan",
    milestoneSubtitle:
      "Delapan tahap dari panggilan pertama sampai go-live. Pembayaran terikat pada persetujuan, jadi Anda hanya membayar pekerjaan yang sudah Anda terima.",
  },

  meta: {
    home: {
      title: "Agilix IT Solutions — Jasa Pembuatan Website, Aplikasi Kasir & Software Bisnis",
      desc: "Agilix adalah software house di Bogor yang merancang, membangun dan mengelola platform web — aplikasi kasir multi-outlet, sistem tagihan langganan dan software bisnis custom.",
    },
    services: {
      title: "Layanan",
      desc: "Pembuatan platform web, aplikasi kasir (POS), desain produk, hosting cloud dan perawatan sistem — satu tim Agilix dari sketsa sampai server produksi.",
    },
    portfolio: {
      title: "Karya",
      desc: "Studi kasus produk Agilix yang sudah dipakai sehari-hari: aplikasi kasir multi-outlet dan konsol tagihan langganan multi-tenant.",
    },
    about: {
      title: "Tentang",
      desc: "Agilix adalah tim engineering kecil di Bogor yang membangun software bisnis dan tetap mengelolanya — kode yang mudah dirawat, pembayaran per tahap dan keamanan sejak awal.",
    },
    contact: {
      title: "Kontak",
      desc: "Ceritakan sistem yang Anda butuhkan. Hubungi tim Agilix di Bogor lewat email, telepon atau WhatsApp, dan lihat delapan tahap yang dilalui setiap proyek.",
    },
    privacy: {
      title: "Kebijakan Privasi",
      desc: "Data apa yang dikumpulkan website Agilix, untuk apa, dan cara meminta PT Agilix Tech melihat, memperbaiki atau menghapus data pribadi Anda.",
    },
    terms: {
      title: "Syarat & Ketentuan",
      desc: "Bagaimana proyek Agilix ditentukan ruang lingkupnya, dibayar per tahap, diserahkan dan didukung, termasuk kepemilikan dan kerahasiaan.",
    },
    caseStudy: (name) => `Studi kasus ${name}`,
    notFound: "Halaman tidak ditemukan",
    og: {
      headline: "Kami membuat software yang dipakai bisnis setiap hari.",
      sub: "Platform web, aplikasi kasir multi-outlet dan tagihan langganan — dibuat di Bogor.",
    },
  },

  ui: {
    homeLink: "Agilix — beranda",
    language: "Bahasa",
    languageNames: { en: "English", id: "Bahasa Indonesia" },
    inProduction: "Sudah dipakai",
    paidSoFar: "Sudah dibayar",
    scrollSteps: "Gulir untuk melihat tahapannya",
    stepOf: (n, total, title) => `Tahap ${n} dari ${total}: ${title}`,
    payment: (pct) => `bayar ${pct}%`,
    allWork: "Semua karya",
    status: "Status",
    timeline: "Waktu",
    type: "Jenis",
    overview: "Ringkasan",
    whatItDoes: "Yang bisa dilakukan",
    builtWith: "Dibangun dengan",
    screens: "Tampilan",
    openScreens: "Buka tangkapan layar",
    signIn: "layar masuk",
    screenshotOf: (name) => `Tangkapan layar ${name}`,
    close: "Tutup",
    prev: "Gambar sebelumnya",
    next: "Gambar berikutnya",
    mapTitle: "Lokasi kantor Agilix di Google Maps",
    heroShots: {
      left: "Dashboard admin Agilix Console berisi data tenant dan langganan",
      center: "Laporan penjualan Agilix POS multi-outlet: penjualan bersih, laba kotor dan metode pembayaran",
      right: "Layar buka shift kasir di Agilix POS",
    },
    whatsappMsg: "Halo Agilix, saya ingin ngobrol soal sistem atau website untuk bisnis saya.",
    whatsappLabel: "Chat di WhatsApp",
    notFoundTitle: "Halaman ini tidak ada",
    notFoundDesc: "Tautannya mungkin salah ketik atau halamannya sudah dipindah. Mulai lagi dari beranda atau lihat karya kami.",
    notFoundHome: "Ke beranda",
    notFoundWork: "Lihat karya",
  },

  milestones: [
    { title: "Kumpulkan kebutuhan", payment: null, desc: "Sesi diskusi tentang tujuan, pengguna, ruang lingkup dan spesifikasi fungsional." },
    { title: "Kunci kebutuhan", payment: null, desc: "Ruang lingkup, arsitektur, jadwal dan kontrak disepakati lalu ditandatangani." },
    { title: "Uang muka", payment: 30, desc: "Mengamankan jadwal tim engineering dan memulai persiapan sprint." },
    { title: "Pengembangan", payment: null, desc: "Sprint untuk tampilan, layanan backend, integrasi dan database." },
    { title: "Pengujian internal", payment: null, desc: "QA, cek performa, perbaikan bug dan pemindaian keamanan." },
    { title: "Uji penerimaan pengguna (UAT)", payment: 20, desc: "Anda meninjau fitur di staging terhadap kebutuhan yang sudah dikunci." },
    { title: "Uji penerimaan produksi (PAT)", payment: 20, desc: "Gladi bersih di lingkungan mirip produksi, termasuk migrasi data." },
    { title: "Go live", payment: 30, desc: "Peluncuran ke produksi, pelunasan dan serah terima ke masa garansi." },
  ],
};

export default id;
