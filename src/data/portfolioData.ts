// Ganti teks, gambar, dan URL Google Drive di sini. Letakkan berkas CV PDF di public/.

const campusCoverImage = "/images/IMG_8843.jpeg";
const campusDocumentationPhotos = [
  {
    src: campusCoverImage,
    alt: "Pembawa acara di panggung kegiatan Soerats",
  },
  {
    src: "/images/campus-event.jpg",
    alt: "Dokumentasi penerima penghargaan dalam kegiatan kampus",
  },
  {
    src: "/images/RLP01774.jpeg",
    alt: "Gerbang acara Soerats dengan dekorasi dan identitas acara",
  },
  {
    src: "/images/soerats-vocalist.jpg",
    alt: "Penyanyi tampil di panggung acara Soerats",
  },
  {
    src: "/images/soerats-guitarist.jpg",
    alt: "Gitaris tampil dalam pertunjukan musik Soerats",
  },
  {
    src: "/images/soerats-stage-team.jpg",
    alt: "Tim musik Soerats berfoto di atas panggung",
  },
  {
    src: "/images/soerats-campus-group.jpg",
    alt: "Peserta acara kampus berfoto bersama",
  },
];

const churchCoverImage = "/images/church-documentation.jpg";
const churchDocumentationPhotos = [
  {
    src: churchCoverImage,
    alt: "Peserta kegiatan gereja bernyanyi bersama",
  },
  {
    src: "/images/church-worships.jpg",
    alt: "Penyanyi tampil dalam kegiatan gereja",
  },
  {
    src: "/images/church-worship-details.jpg",
    alt: "Dokumentasi penampilan musik dalam kegiatan gereja",
  },
  {
    src: "/images/frontliners-performance.jpg",
    alt: "Pertunjukan musik di atas panggung",
  },
  {
    src: "/images/frontliners-presenter.jpg",
    alt: "Pembawa acara sedang berbicara di atas panggung",
  },
  {
    src: "/images/frontliners-preparation.jpg",
    alt: "Tim acara menyiapkan materi sebelum pertunjukan",
  },
  {
    src: "/images/frontliners-stage.jpg",
    alt: "Penampilan musik dengan para pengisi acara di atas panggung",
  },
];

export const portfolioData = {
  name: "Valentino Juan Sava Harianto",
  monogram: "VJ",
  role: "Media Kreatif · Fotografi · Videografi",
  availability: "Terbuka untuk magang dan kolaborasi",
  location: "Semarang, Jawa Tengah, Indonesia",
  introduction:
    "Mahasiswa Teknik Informatika SCU dan Staf Informasi dan Media BEM SCU. Berpengalaman dalam produksi konten, fotografi, videografi, dan multimedia acara; memadukan kepekaan visual dengan pola pikir terstruktur untuk menyampaikan cerita secara menarik.",
  biography:
    "Saya mahasiswa S1 Teknik Informatika di SCU yang berfokus pada media kreatif, komunikasi visual, dan produksi konten digital. Pengalaman sebagai Staf Informasi dan Media BEM SCU serta di tim multimedia acara mengasah kemampuan saya dalam merencanakan konten, menulis caption dan materi promosi, mengoperasikan kamera, mengolah foto dan video, serta bekerja lintas tim.",
  highlights: [
    {
      value: "~60%",
      label: "Kontribusi Video",
      detail: "Terlibat dalam produksi video untuk tiga kanal Instagram organisasi dan komunitas.",
    },
    {
      value: "2+ tahun",
      label: "Multimedia dan Dokumentasi",
      detail: "Berpengalaman mengoperasikan kamera, OBS Studio, Resolume Arena, dan mengatur pencahayaan acara.",
    },
    {
      value: "Lintas disiplin",
      label: "Kreativitas dan Teknologi",
      detail: "Memadukan penceritaan visual dengan latar belakang Teknik Informatika, UI/UX, dan pengembangan web.",
    },
  ],
  email: "vlntino.jsh@gmail.com",
  phone: "+62 812-8282-6717",
  phoneDigits: "6281282826717",
  instagram: "https://instagram.com/valensavan",
  instagramHandle: "@valensavan",
  relatedInstagramAccounts: [
    {
      name: "BEM SCU",
      handle: "@bemscu",
      period: "Akhir 2025 — Sekarang",
      url: "https://www.instagram.com/bemscu/",
    },
    {
      name: "Soerats 2026",
      handle: "@soerats2026",
      period: "Akhir 2025 — Sekarang",
      url: "https://www.instagram.com/soerats2026/",
    },
    {
      name: "Kingdom Fun Club",
      handle: "@kingdomfunclub",
      period: "Awal 2025 — Sekarang",
      url: "https://www.instagram.com/kingdomfunclub/",
    },
  ],
  cvUrl: "/cv-valentino-juan-sava-harianto.pdf",
  driveFolderUrl:
    "https://drive.google.com/drive/folders/1wsjLDBjSbjhH-vu9sdwBZ39IZPwWDtx_",
  portrait: "/images/valentino-portrait.jpg",
  campusDocumentationPhotos,
  churchDocumentationPhotos,
  projects: [
    {
      id: "campus-documentation",
      title: "Dokumentasi dan Publikasi Kampus",
      period: "2025 — 2026",
      role: "Staf Informasi dan Media · BEM SCU dan Soerats",
      summary:
        "Mendokumentasikan acara dan mendukung produksi materi publikasi media sosial untuk kegiatan BEM SCU dan Soerats.",
      deliverables: [
        "Fotografi panggung dan dokumentasi momen utama",
        "Produksi materi publikasi dan promosi kampus",
        "Koordinasi dengan tim desain dan divisi terkait",
      ],
      tools: ["Fotografi", "Perencanaan Konten", "Copywriting", "Adobe Photoshop", "Canva"],
      visualLabel: "Dokumentasi kegiatan dan publikasi kampus",
      image: campusDocumentationPhotos[0].src,
      gallery: campusDocumentationPhotos,
      visualClass: "visual-photo",
    },
    {
      id: "church-documentation",
      title: "Dokumentasi dan Multimedia Gereja",
      period: "2024 — Sekarang",
      role: "Tim Multimedia dan Acara · Kepanitiaan Gereja",
      summary:
        "Menangani operasional multimedia serta dokumentasi foto dan video untuk kebutuhan publikasi dan arsip kegiatan.",
      deliverables: [
        "Pengoperasian kamera, OBS Studio, Resolume Arena, dan pencahayaan",
        "Dokumentasi foto dan video penampilan panggung",
        "Penyuntingan materi visual untuk publikasi dan arsip",
      ],
      tools: ["Pengoperasian Kamera", "OBS Studio", "Resolume Arena", "Pencahayaan", "Penyuntingan Video"],
      visualLabel: "Dokumentasi kegiatan gereja",
      image: churchDocumentationPhotos[0].src,
      gallery: churchDocumentationPhotos,
      visualClass: "visual-photo",
    },
  ],
  education: [
    {
      period: "2023 — Sekarang",
      school: "Soegijapranata Catholic University (SCU)",
      program: "S1 Teknik Informatika",
      note: "Mengembangkan dasar teknologi, pemecahan masalah, UI/UX, dan pemahaman produk digital.",
    },
    {
      period: "2020 — 2023",
      school: "SMK Nusaputera 1",
      program: "Teknik Komputer dan Jaringan (TKJ)",
      note: "Mempelajari dasar sistem komputer, jaringan, dan dukungan teknis perangkat.",
    },
  ],
  experience: [
    {
      organization: "Badan Eksekutif Mahasiswa (BEM) SCU dan Soerats",
      role: "Staf Informasi dan Media",
      period: "2025 — 2026",
      focus: "Publikasi dan Media Sosial",
      highlights: [
        "Merencanakan dan mengelola konten serta publikasi media sosial BEM SCU dan Soerats, termasuk konten video.",
        "Menulis caption, materi promosi, dan informasi publikasi untuk berbagai kegiatan kampus.",
        "Berkolaborasi dengan tim desain dan divisi terkait dalam produksi konten.",
      ],
    },
    {
      organization: "Berbagai Kepanitiaan Gereja",
      role: "Tim Multimedia dan Acara",
      period: "2024 — Sekarang",
      focus: "Operasional Multimedia dan Dokumentasi",
      highlights: [
        "Menangani operasional multimedia acara, termasuk kamera, OBS Studio, Resolume Arena, dan pencahayaan.",
        "Mendokumentasikan acara dalam foto dan video serta menyunting materi untuk publikasi dan arsip.",
        "Berkolaborasi dengan tim produksi untuk memenuhi kebutuhan visual dan teknis acara.",
      ],
    },
    {
      organization: "IT TALK",
      role: "Magang Teknisi Komputer",
      period: "2022",
      focus: "Dukungan dan Pemeliharaan Perangkat",
      highlights: [
        "Membantu pemeriksaan, pemeliharaan, dan perbaikan perangkat keras maupun perangkat lunak komputer.",
      ],
    },
  ],
  skillGroups: [
    {
      name: "Media dan Konten",
      items: [
        "Perencanaan Konten",
        "Copywriting",
        "Pengelolaan Media Sosial",
        "Fotografi",
        "Videografi",
      ],
    },
    {
      name: "Desain dan Multimedia",
      items: [
        "Desain Grafis",
        "Canva",
        "Adobe Photoshop",
        "CapCut",
        "Penyuntingan Video",
        "Desain UI/UX",
        "Pengoperasian Kamera",
        "OBS Studio",
        "Resolume Arena",
        "Tata Cahaya",
      ],
    },
    {
      name: "Pemrograman dan Web",
      items: ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "PHP", "Python"],
    },
    {
      name: "Kompetensi Profesional",
      items: ["Komunikasi", "Koordinasi Tim", "Pemecahan Masalah", "Manajemen Waktu"],
    },
  ],
};
