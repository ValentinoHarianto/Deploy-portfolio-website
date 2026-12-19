// Ganti teks, gambar, tautan media sosial, dan URL Google Drive di sini. Letakkan berkas CV PDF di public/.

export type ProjectCategory = "semua" | "dokumentasi" | "web-uiux";

export interface GalleryPhoto {
  src: string;
  alt: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "semua">;
  categoryLabel: string;
  period: string;
  role: string;
  summary: string;
  impact: string;
  deliverables: string[];
  tools: string[];
  visualLabel: string;
  image?: string;
  gallery: GalleryPhoto[];
  visualClass: string;
  liveUrl?: string;
  caseStudyHighlights?: { label: string; value: string }[];
}

export interface RoleLens {
  id: string;
  label: string;
  description: string;
  matchedGroups: string[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

const campusCoverImage = "/images/IMG_8843.jpeg";
const campusDocumentationPhotos: GalleryPhoto[] = [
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
const churchDocumentationPhotos: GalleryPhoto[] = [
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

export const projectCategoryFilters: { id: ProjectCategory; label: string }[] = [
  { id: "semua", label: "Semua Karya" },
  { id: "dokumentasi", label: "Dokumentasi & Multimedia" },
  { id: "web-uiux", label: "Web & UI/UX" },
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
  // Opsional: isi tautan LinkedIn & GitHub di sini agar otomatis tampil di bagian Kontak dan metadata SEO.
  linkedinUrl: "",
  githubUrl: "",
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
      category: "dokumentasi",
      categoryLabel: "Dokumentasi & Publikasi",
      period: "2025 — 2026",
      role: "Staf Informasi dan Media · BEM SCU dan Soerats",
      summary:
        "Mendokumentasikan acara dan mendukung produksi materi publikasi media sosial untuk kegiatan BEM SCU dan Soerats.",
      impact:
        "Menjaga konsistensi visual publikasi dan turut memproduksi sekitar 60% konten video di kanal @bemscu dan @soerats2026.",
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
      category: "dokumentasi",
      categoryLabel: "Multimedia & Dokumentasi",
      period: "2024 — Sekarang",
      role: "Tim Multimedia dan Acara · Kepanitiaan Gereja",
      summary:
        "Menangani operasional multimedia serta dokumentasi foto dan video untuk kebutuhan publikasi dan arsip kegiatan.",
      impact:
        "Mendukung kelancaran visual acara secara langsung (kamera, OBS, Resolume, tata cahaya) serta arsip dokumentasi rapi.",
      deliverables: [
        "Pengoperasian kamera, OBS Studio, Resolume Arena, dan pencahayaan",
        "Dokumentasi foto dan video penampilan panggung",
        "Penyuntingan materi visual untuk publikasi dan arsip",
      ],
      tools: [
        "Pengoperasian Kamera",
        "OBS Studio",
        "Resolume Arena",
        "Pencahayaan",
        "Penyuntingan Video",
      ],
      visualLabel: "Dokumentasi kegiatan gereja",
      image: churchDocumentationPhotos[0].src,
      gallery: churchDocumentationPhotos,
      visualClass: "visual-photo",
    },
    {
      id: "perkap-unika-portal",
      title: "PERKAP UNIKA — Portal Peminjaman Alat",
      category: "web-uiux",
      categoryLabel: "Aplikasi Web · Full-Stack",
      period: "2026",
      role: "Full-Stack Web & UI/UX · Proyek Coding",
      summary:
        "Merancang dan membangun portal peminjaman alat perlengkapan untuk lingkungan Universitas Katolik Soegijapranata dengan akses login khusus email resmi kampus.",
      impact:
        "Menyediakan gerbang autentikasi tunggal Google Kampus serta arsitektur frontend-backend terpisah yang siap diakses lewat web maupun perangkat seluler (PWA).",
      deliverables: [
        "Antarmuka web responsif berbasis React & Vite dengan dukungan Progressive Web App (PWA)",
        "Integrasi autentikasi khusus akun Google resmi kampus dan alur akses terverifikasi",
        "Layanan API backend terpisah berbasis Express.js untuk pengelolaan data peminjaman alat",
      ],
      tools: ["React.js", "Vite", "Express.js", "PWA", "Desain UI/UX"],
      visualLabel: "Pratinjau antarmuka portal PERKAP UNIKA - Sistem Peminjaman Alat",
      image: "/images/perkap-unika-preview.png",
      gallery: [
        {
          src: "/images/perkap-unika-preview.png",
          alt: "Tampilan portal masuk PERKAP UNIKA — Sistem Peminjaman Alat dengan autentikasi Google Kampus",
        },
      ],
      visualClass: "visual-photo",
    },
    {
      id: "pokemon-tcg-tracker",
      title: "Pokémon TCG Tracker — Live Board & Damage Counter",
      category: "web-uiux",
      categoryLabel: "Aplikasi Web · Real-Time",
      period: "2026",
      role: "Desain UI/UX & Pengembangan Web · Proyek Coding",
      summary:
        "Membangun aplikasi pelacak papan pertandingan dan penghitung damage Pokémon TCG berbahasa Indonesia dengan sinkronisasi room real-time untuk dua pemain sekaligus.",
      impact:
        "Memudahkan pemain memantau status pertandingan secara sinkron (giliran, skor Bo3, Prize Card, Energy, kondisi status, hingga perluasan 8 slot Bench) dari satu antarmuka responsif.",
      deliverables: [
        "Sinkronisasi status pertandingan antar perangkat secara real-time berbasis kode room (Live Sync)",
        "Tata letak papan dua pemain (Lawan & Pemain) dengan tombol tukar sudut pandang (POV), pelacak giliran, Bo3, Stadium, dan Undo/Reset",
        "Manajemen status kartu mendetail: Max HP, Energy, Tool, Special Conditions, damage counter cepat, Switch to Active, dan ekspansi 5→8 slot Bench (Area Zero)",
      ],
      tools: ["JavaScript", "HTML & CSS", "Firebase Hosting", "Real-Time Sync", "Desain UI/UX"],
      visualLabel: "Pratinjau antarmuka aplikasi Pokémon TCG Tracker & Damage Counter",
      image: "/images/poke-tcg-counter-preview.png",
      gallery: [
        {
          src: "/images/poke-tcg-counter-preview.png",
          alt: "Tampilan papan dua pemain Pokémon TCG Tracker dengan Live Sync room, penghitung damage, Prize Card, dan status kondisi",
        },
      ],
      visualClass: "visual-photo",
    },
  ] satisfies PortfolioProject[],
  roleLenses: [
    {
      id: "all",
      label: "Semua Kompetensi",
      description: "Gambaran lengkap keterampilan kreatif, multimedia, teknologi web, dan kolaborasi.",
      matchedGroups: [
        "Media dan Konten",
        "Desain dan Multimedia",
        "Pemrograman dan Web",
        "Kompetensi Profesional",
      ],
    },
    {
      id: "social-content",
      label: "Social Media & Konten",
      description: "Relevan untuk peran Social Media Specialist, Content Creator, dan Creative Publication.",
      matchedGroups: ["Media dan Konten", "Kompetensi Profesional"],
    },
    {
      id: "multimedia-event",
      label: "Multimedia & Dokumentasi",
      description: "Relevan untuk peran Photographer, Videographer, Video Editor, dan Event Multimedia.",
      matchedGroups: ["Media dan Konten", "Desain dan Multimedia"],
    },
    {
      id: "web-uiux",
      label: "UI/UX & Web Dev",
      description: "Relevan untuk peran Frontend / Web Developer Intern dan UI/UX Designer.",
      matchedGroups: ["Desain dan Multimedia", "Pemrograman dan Web", "Kompetensi Profesional"],
    },
  ] satisfies RoleLens[],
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
  // Opsional: tambahkan 1–2 kutipan rekomendasi dari ketua divisi BEM, Soerats, atau koordinator multimedia.
  testimonials: [] as TestimonialItem[],
};
