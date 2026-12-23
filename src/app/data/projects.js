/**
 * Case studies shown on the home page, /portfolio and /portfolio/[slug].
 * Facts that don't change with language live in BASE; wording lives in TEXT[lang].
 * Screenshot captions in TEXT line up with BASE screenshots by index.
 */

const BASE = [
  {
    slug: "invoice-management",
    status: "completed",
    host: "invoice-manajemen.agilix.id",
    coverImage: "/screenshots/posAgilix-saas-pos-platform-cover.png",
    screenshots: [
      "/screenshots/posAgilix-saas-pos-platform-dashboard.png",
      "/screenshots/posAgilix-saas-pos-platform-tenant.png",
      "/screenshots/posAgilix-saas-pos-platform-billing.png",
    ],
    techs: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "NextAuth.js", "Recharts", "Resend"],
  },
  {
    slug: "agilix-pos-multi-outlet-cashier-system",
    status: "completed",
    host: "pos.agilix.id",
    coverImage: "/screenshots/agilix-pos-login-kasir.jpg",
    screenshots: [
      "/screenshots/agilix-pos-laporan-penjualan.jpg",
      "/screenshots/agilix-pos-laporan-inventori.jpg",
      "/screenshots/agilix-pos-laporan-keuangan.jpg",
      "/screenshots/agilix-pos-buka-shift.jpg",
    ],
    techs: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "NextAuth.js", "Recharts", "Resend"],
  },
];

const TEXT = {
  en: {
    "invoice-management": {
      title: "Invoice Management — Subscription Billing Console",
      tag: "SaaS platform",
      date: "Jun — Sep 2026",
      desc: "Multi-tenant console that manages POS subscriptions, tenant billing and user access — the admin backbone behind Agilix POS.",
      highlights: [
        "Subscription billing with automatic tenant locking",
        "MRR, overdue and growth dashboard",
        "Role-based access with a full audit trail",
      ],
      captions: [
        "Admin dashboard — tenant growth and revenue at a glance",
        "Tenant management — plans, billing cycles and status",
        "Invoices — generated automatically, ready to print or send as PDF",
      ],
      overview:
        "Invoice Management is the back office for Agilix POS. Restaurant and retail tenants use the point-of-sale app every day; this console is where PT Agilix Tech onboards those tenants, sets their plans, bills them and watches who is overdue. It runs in production and serves UMKM businesses across Indonesia.",
      features: [
        "Locks a tenant automatically when a plan expires or an invoice passes its due date, and unlocks it when payment arrives.",
        "Dashboard with active tenants, monthly recurring revenue, overdue receivables and month-on-month growth.",
        "Onboards F&B and retail tenants, assigns monthly or yearly billing and sets how many outlets each may run.",
        "Alert panel for overdue accounts and failed renewals, so follow-up happens the same day.",
        "Separate Super Admin and Tenant Admin roles, each limited to the data it is allowed to see.",
        "Audit log of every admin action, invoice change and status change.",
      ],
    },
    "agilix-pos-multi-outlet-cashier-system": {
      title: "Agilix POS — Multi-Outlet Point of Sale",
      tag: "Point of sale",
      date: "Jun — Sep 2026",
      desc: "Cloud point-of-sale system for F&B and retail: multiple outlets, cashier shifts, live sales reports, stock tracking and PSAK-standard financial statements.",
      highlights: [
        "Cashier shifts with opening float and reconciliation",
        "Live sales, profit and payment-method reports",
        "PSAK-standard financial statements",
      ],
      captions: [
        "Sales report — net sales, gross profit and payment methods, live",
        "Inventory report — stock value per outlet with low-stock alerts",
        "Financial statements — income statement and balance sheet to PSAK",
        "Opening a cashier shift — float entry with quick amounts",
      ],
      overview:
        "Agilix POS is a cloud point-of-sale system built for Indonesian cafés, restaurants and shops. Cashiers and store managers use it every day to take payments, open and close shifts, manage menus and stock, and pull reports — from any device with a browser. Its tenants are billed through the Invoice Management console.",
      features: [
        "Several outlets under one account, each with its own cashiers and shifts, plus combined reporting.",
        "Shifts open with a cash float and close with reconciliation; no sales can be taken outside an open shift.",
        "Live net sales, gross profit, cash-in and transaction counts, with best-selling products and QRIS vs cash split.",
        "Stock levels and value for ingredients and packaging, with alerts before an item runs out.",
        "Income statement, balance sheet and cash flow generated to PSAK, ready to print or export as PDF.",
        "Dine-in table orders alongside takeaway and delivery, with variants, bundles and kitchen status.",
      ],
    },
  },
  id: {
    "invoice-management": {
      title: "Invoice Management — Konsol Tagihan Langganan",
      tag: "Platform SaaS",
      date: "Jun — Sep 2026",
      desc: "Konsol multi-tenant untuk mengelola langganan POS, tagihan tenant dan hak akses pengguna — dapur administrasi di balik Agilix POS.",
      highlights: [
        "Tagihan langganan dengan penguncian tenant otomatis",
        "Dashboard MRR, tunggakan dan pertumbuhan",
        "Hak akses per peran dengan jejak audit lengkap",
      ],
      captions: [
        "Dashboard admin — pertumbuhan tenant dan pendapatan dalam satu layar",
        "Manajemen tenant — paket, siklus tagihan dan status",
        "Invoice — dibuat otomatis, siap dicetak atau dikirim sebagai PDF",
      ],
      overview:
        "Invoice Management adalah back office untuk Agilix POS. Tenant restoran dan retail memakai aplikasi kasirnya setiap hari; di konsol inilah PT Agilix Tech mendaftarkan tenant, menentukan paketnya, menagih, dan memantau siapa yang menunggak. Sistem ini sudah berjalan di produksi dan melayani UMKM di berbagai kota di Indonesia.",
      features: [
        "Mengunci tenant otomatis saat paket habis atau invoice lewat jatuh tempo, dan membukanya lagi begitu pembayaran masuk.",
        "Dashboard berisi jumlah tenant aktif, pendapatan berulang bulanan, piutang tertunggak dan pertumbuhan per bulan.",
        "Mendaftarkan tenant F&B dan retail, mengatur tagihan bulanan atau tahunan, dan membatasi jumlah outlet tiap tenant.",
        "Panel peringatan untuk akun yang menunggak dan perpanjangan yang gagal, supaya bisa ditindaklanjuti hari itu juga.",
        "Peran Super Admin dan Tenant Admin dipisah, masing-masing hanya melihat data yang menjadi haknya.",
        "Log audit untuk setiap tindakan admin, perubahan invoice dan perubahan status.",
      ],
    },
    "agilix-pos-multi-outlet-cashier-system": {
      title: "Agilix POS — Aplikasi Kasir Multi-Outlet",
      tag: "Aplikasi kasir",
      date: "Jun — Sep 2026",
      desc: "Aplikasi kasir berbasis cloud untuk F&B dan retail: banyak outlet, shift kasir, laporan penjualan langsung, pencatatan stok dan laporan keuangan sesuai PSAK.",
      highlights: [
        "Shift kasir dengan modal awal dan rekonsiliasi",
        "Laporan penjualan, laba dan metode bayar secara langsung",
        "Laporan keuangan sesuai PSAK",
      ],
      captions: [
        "Laporan penjualan — penjualan bersih, laba kotor dan metode pembayaran, langsung",
        "Laporan inventori — nilai stok per outlet dengan peringatan stok menipis",
        "Laporan keuangan — laba rugi dan neraca sesuai PSAK",
        "Buka shift kasir — isi modal awal dengan nominal cepat",
      ],
      overview:
        "Agilix POS adalah aplikasi kasir berbasis cloud untuk kafe, restoran dan toko di Indonesia. Kasir dan kepala toko memakainya setiap hari untuk menerima pembayaran, membuka dan menutup shift, mengatur menu dan stok, serta menarik laporan — dari perangkat apa pun yang punya browser. Tagihan tenant-nya dikelola lewat konsol Invoice Management.",
      features: [
        "Banyak outlet dalam satu akun, masing-masing dengan kasir dan shift sendiri, plus laporan gabungan.",
        "Shift dibuka dengan modal awal dan ditutup dengan rekonsiliasi; transaksi tidak bisa dilakukan di luar shift yang aktif.",
        "Penjualan bersih, laba kotor, kas masuk dan jumlah transaksi secara langsung, lengkap dengan produk terlaris dan perbandingan QRIS vs tunai.",
        "Jumlah dan nilai stok bahan baku serta kemasan, dengan peringatan sebelum barang habis.",
        "Laporan laba rugi, neraca dan arus kas sesuai PSAK, siap dicetak atau diekspor ke PDF.",
        "Pesanan dine-in per meja bersama takeaway dan delivery, dengan varian, paket dan status dapur.",
      ],
    },
  },
};

function build(base, lang) {
  const t = (TEXT[lang] || TEXT.en)[base.slug];
  return {
    ...base,
    ...t,
    screenshots: base.screenshots.map((src, i) => ({ src, caption: t.captions[i] })),
  };
}

export function getProjects(lang = "en") {
  return BASE.map((p) => build(p, lang));
}

export function getProjectBySlug(slug, lang = "en") {
  const base = BASE.find((p) => p.slug === slug);
  return base ? build(base, lang) : null;
}

export const PROJECT_SLUGS = BASE.map((p) => p.slug);
