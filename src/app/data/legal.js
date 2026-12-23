// Privacy policy and terms, per language. Each section is a heading plus
// paragraphs; a paragraph may be an array of strings to render as a list.
// Keep statements to what the site and the business actually do.

const UPDATED = { en: "23 December 2026", id: "23 Desember 2026" };
const EMAIL = "agilixsan@gmail.com";

const legal = {
  en: {
    updatedLabel: "Last updated",
    updated: UPDATED.en,
    email: EMAIL,
    privacy: {
      title: "Privacy policy",
      subtitle: "What this website collects, why, and how to ask us to change or delete it.",
      sections: [
        {
          h: "Who we are",
          p: [
            "This website is run by PT Agilix Tech (“Agilix”), Komp. Inkopad, Kec. Tajurhalang, Kab. Bogor 16320, Indonesia. We decide how the personal data collected here is used.",
          ],
        },
        {
          h: "What we collect",
          p: [
            [
              "Contact form: your name, email address, subject and message. The form is delivered to our inbox through EmailJS.",
              "Email, phone and WhatsApp: whatever you choose to send us. WhatsApp messages are handled by WhatsApp under its own terms.",
              "Visit statistics: Vercel Web Analytics records the pages viewed, the referring site, country and device type. It uses no cookies and does not follow you across other sites. Vercel Speed Insights records how fast pages load.",
              "Server logs: our hosting provider, Vercel, keeps technical logs such as IP address and browser type to run and protect the site.",
              "Map: the contact page embeds Google Maps. When it loads, Google may process data and set cookies under its own privacy policy.",
            ],
          ],
        },
        {
          h: "How we use it",
          p: [
            "To reply to your enquiry, prepare an estimate, deliver and support a project, and see which pages are useful so we can improve the site. We do not sell personal data or use it for advertising.",
          ],
        },
        {
          h: "Data in client projects",
          p: [
            "Data stored in systems we build or operate for a client is processed only on that client’s instructions and under the project contract, and is kept confidential. We sign a non-disclosure agreement on request.",
          ],
        },
        {
          h: "How long we keep it",
          p: [
            "Enquiry messages are kept for as long as we need them to respond and follow up on a possible project. You can ask us to delete them at any time.",
          ],
        },
        {
          h: "Your rights",
          p: [
            "Under Indonesia’s Personal Data Protection Law (UU No. 27 Tahun 2022) you can ask to see the data we hold about you, correct it, delete it, or withdraw your consent. Email us and we will act on the request.",
          ],
        },
        {
          h: "Security",
          p: [
            "The site is served over HTTPS, and only team members who need personal data to do their work can access it.",
          ],
        },
        {
          h: "Changes and contact",
          p: [
            "If this policy changes, the date at the top of this page changes with it. Questions or requests go to",
          ],
          mail: true,
        },
      ],
    },
    terms: {
      title: "Terms of service",
      subtitle: "How Agilix projects are scoped, paid for, handed over and supported.",
      sections: [
        {
          h: "Scope",
          p: [
            "Agilix builds web applications, point-of-sale systems and the cloud infrastructure they run on. Every project is defined in a written scope or requirements document that both sides agree on before development starts.",
            "Information on this website is general. Prices and timelines are binding only when they appear in a written quotation or contract.",
          ],
        },
        {
          h: "Milestones and payment",
          p: [
            "Projects move through eight checkpoints, from gathering requirements to go-live. Unless the contract says otherwise, payment is split as follows:",
            ["30% down payment after the requirements are locked", "20% after user acceptance testing (UAT)", "20% after production acceptance testing (PAT)", "30% at go-live"],
          ],
        },
        {
          h: "Changes to scope",
          p: ["Work outside the agreed scope is estimated and agreed separately before we start on it."],
        },
        {
          h: "Ownership",
          p: [
            "Once the project is paid in full, the custom source code and design files made for it belong to the client. Open-source and third-party components stay under their own licences.",
          ],
        },
        {
          h: "Warranty and maintenance",
          p: [
            "After go-live we fix defects for the warranty period set in the contract. Ongoing maintenance, new features and service levels are covered by a separate agreement.",
          ],
        },
        {
          h: "Confidentiality",
          p: ["Business information, source code and data you share with us are kept confidential. We sign a non-disclosure agreement on request."],
        },
        {
          h: "Contracts and contact",
          p: [
            "Where a signed contract differs from these terms, the contract applies. Questions about a contract or an NDA go to",
          ],
          mail: true,
        },
      ],
    },
  },

  id: {
    updatedLabel: "Terakhir diperbarui",
    updated: UPDATED.id,
    email: EMAIL,
    privacy: {
      title: "Kebijakan privasi",
      subtitle: "Data apa yang dikumpulkan website ini, untuk apa, dan cara meminta kami mengubah atau menghapusnya.",
      sections: [
        {
          h: "Siapa kami",
          p: [
            "Website ini dikelola oleh PT Agilix Tech (“Agilix”), Komp. Inkopad, Kec. Tajurhalang, Kab. Bogor 16320, Indonesia. Kami yang menentukan bagaimana data pribadi yang terkumpul di sini digunakan.",
          ],
        },
        {
          h: "Data yang kami kumpulkan",
          p: [
            [
              "Form kontak: nama, alamat email, subjek dan pesan Anda. Form ini dikirim ke kotak masuk kami melalui EmailJS.",
              "Email, telepon dan WhatsApp: apa pun yang Anda kirimkan kepada kami. Pesan WhatsApp diproses oleh WhatsApp sesuai ketentuannya sendiri.",
              "Statistik kunjungan: Vercel Web Analytics mencatat halaman yang dibuka, situs asal, negara dan jenis perangkat. Layanan ini tidak memakai cookie dan tidak melacak Anda di situs lain. Vercel Speed Insights mencatat kecepatan halaman dimuat.",
              "Log server: penyedia hosting kami, Vercel, menyimpan log teknis seperti alamat IP dan jenis browser untuk menjalankan dan melindungi website.",
              "Peta: halaman kontak menampilkan Google Maps. Saat peta dimuat, Google dapat memproses data dan memasang cookie sesuai kebijakan privasinya sendiri.",
            ],
          ],
        },
        {
          h: "Untuk apa data dipakai",
          p: [
            "Untuk membalas pertanyaan Anda, menyusun perkiraan biaya, mengerjakan dan mendukung proyek, serta melihat halaman mana yang berguna supaya website bisa diperbaiki. Kami tidak menjual data pribadi dan tidak memakainya untuk iklan.",
          ],
        },
        {
          h: "Data dalam proyek klien",
          p: [
            "Data yang tersimpan di sistem yang kami bangun atau kelola untuk klien hanya diproses sesuai instruksi klien dan kontrak proyek, serta dijaga kerahasiaannya. Kami bersedia menandatangani perjanjian kerahasiaan (NDA) bila diminta.",
          ],
        },
        {
          h: "Berapa lama data disimpan",
          p: [
            "Pesan pertanyaan disimpan selama kami perlukan untuk membalas dan menindaklanjuti kemungkinan proyek. Anda bisa meminta kami menghapusnya kapan saja.",
          ],
        },
        {
          h: "Hak Anda",
          p: [
            "Berdasarkan Undang-Undang Pelindungan Data Pribadi (UU No. 27 Tahun 2022), Anda berhak meminta melihat data Anda yang kami simpan, memperbaikinya, menghapusnya, atau menarik persetujuan. Kirim email kepada kami dan permintaan akan kami proses.",
          ],
        },
        {
          h: "Keamanan",
          p: [
            "Website ini diakses melalui HTTPS, dan hanya anggota tim yang membutuhkan data pribadi untuk pekerjaannya yang bisa mengaksesnya.",
          ],
        },
        {
          h: "Perubahan dan kontak",
          p: ["Jika kebijakan ini berubah, tanggal di bagian atas halaman ini ikut berubah. Pertanyaan atau permintaan bisa dikirim ke"],
          mail: true,
        },
      ],
    },
    terms: {
      title: "Syarat & ketentuan",
      subtitle: "Bagaimana proyek Agilix ditentukan ruang lingkupnya, dibayar, diserahkan dan didukung.",
      sections: [
        {
          h: "Ruang lingkup",
          p: [
            "Agilix membangun aplikasi web, sistem kasir (POS) dan infrastruktur cloud tempat sistem itu berjalan. Setiap proyek ditentukan dalam dokumen ruang lingkup atau kebutuhan tertulis yang disepakati kedua pihak sebelum pengembangan dimulai.",
            "Informasi di website ini bersifat umum. Harga dan jadwal baru mengikat bila tercantum dalam penawaran tertulis atau kontrak.",
          ],
        },
        {
          h: "Tahapan dan pembayaran",
          p: [
            "Proyek melewati delapan tahap, dari pengumpulan kebutuhan sampai go-live. Kecuali kontrak menyebutkan lain, pembayaran dibagi sebagai berikut:",
            ["30% uang muka setelah kebutuhan dikunci", "20% setelah uji penerimaan pengguna (UAT)", "20% setelah uji penerimaan produksi (PAT)", "30% saat go-live"],
          ],
        },
        {
          h: "Perubahan ruang lingkup",
          p: ["Pekerjaan di luar ruang lingkup yang disepakati diperkirakan dan disetujui terpisah sebelum dikerjakan."],
        },
        {
          h: "Kepemilikan",
          p: [
            "Setelah proyek dibayar lunas, kode sumber dan file desain yang dibuat khusus untuk proyek tersebut menjadi milik klien. Komponen open-source dan pihak ketiga tetap mengikuti lisensinya masing-masing.",
          ],
        },
        {
          h: "Garansi dan perawatan",
          p: [
            "Setelah go-live kami memperbaiki bug selama masa garansi yang ditetapkan dalam kontrak. Perawatan berkala, fitur baru dan tingkat layanan (SLA) diatur dalam perjanjian terpisah.",
          ],
        },
        {
          h: "Kerahasiaan",
          p: ["Informasi bisnis, kode sumber dan data yang Anda bagikan kepada kami dijaga kerahasiaannya. Kami bersedia menandatangani NDA bila diminta."],
        },
        {
          h: "Kontrak dan kontak",
          p: ["Jika kontrak yang ditandatangani berbeda dengan ketentuan ini, yang berlaku adalah kontrak. Pertanyaan tentang kontrak atau NDA bisa dikirim ke"],
          mail: true,
        },
      ],
    },
  },
};

export default legal;
