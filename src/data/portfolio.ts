export type SectorId = "operator" | "development" | "film" | "workshop" | "research" | "transmission";
export type ProjectStatus = "Dalam pengembangan" | "Detail menyusul" | "Aset belum tersedia" | "Selesai" | "Repositori tersedia";
export type Project = { id?: string; title: string; description: string; status: ProjectStatus; url?: string; screenshot?: string; thumbnail?:string;illustration?:string;illustrationThumbnail?:string;category?:string };
export type Sector = { id: SectorId; number: string; name: string; label: string; description: string; accent: string };
export type PhotoCategory = "Landscape" | "Street" | "Event" | "Cinematic";
export type Photo = { id: string; title: string; alt: string; category: PhotoCategory; src: string; beforeSrc?: string; caption?: string; thumbnailSrc?:string; framingConfirmed?:boolean };
export type PhotoSlot = { id: string; category: PhotoCategory; photo: Photo | null };
export type Contact = { label: string; value: string; url: string };
export type ContactKind = "email" | "github" | "instagram" | "linkedin";
export type SkillGroup = { id: "frontend" | "backend" | "design" | "hardware"; title: string; summary: string; items: string[] };

export const contactChannels: Record<ContactKind, string | null> = {
  email: "syahdanherdhiyanta12@gmail.com",
  github: "https://github.com/pixelzz12",
  instagram: "https://instagram.com/syhdaann12",
  linkedin: "https://www.linkedin.com/in/syahdan-herdhiyanta-a09b8b425",
};

export const profile = {
  name: "Muhammad Syahdan Herdhiyanta",
  shortName: "Syahdan",
  role: "Creative Website Developer · Mahasiswa Teknik Informatika",
  focusAreas: ["Frontend & Web Interaktif", "Backend & Database", "Desain & Dokumentasi", "Eksperimen Hardware & AI"],
  introduction: "Halo, aku Syahdan — mahasiswa Teknik Informatika Universitas Airlangga (angkatan 2026) yang membangun web interaktif, mengeksplorasi sistem backend & database, serta aktif di fotografi dan desain publikasi.",
  university: "Universitas Airlangga",
  faculty: "Fakultas Vokasi",
  program: "Teknik Informatika (2026 – sekarang)",
  portrait: "/assets/profile/syahdan-profile-v2.webp" as string | null,
  universityLogo: "/assets/logos/unair-official.png" as string | null,
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend & Web Interaktif",
    summary: "Membangun antarmuka responsif, pengalaman 3D di browser, dan halaman web modern.",
    items: ["HTML5 & CSS3", "JavaScript & TypeScript", "React & Next.js", "Tailwind CSS", "Three.js & React Three Fiber"],
  },
  {
    id: "backend",
    title: "Backend, Pemrograman & Database",
    summary: "Pengembangan sisi server, logika pemrograman lintas bahasa, dan basis data relasional.",
    items: ["PHP & Laravel", "Node.js & Express.js", "Python, Java, C & C++", "MySQL & SQL", "Git, GitHub & Docker"],
  },
  {
    id: "design",
    title: "UI/UX, Desain & Dokumentasi",
    summary: "Berpengalaman sebagai Koordinator PDD untuk desain publikasi, foto, dan produksi video.",
    items: ["Figma", "Adobe Photoshop & Illustrator", "Adobe Lightroom", "Premiere Pro, After Effects & DaVinci Resolve", "Canva & CapCut"],
  },
  {
    id: "hardware",
    title: "Eksperimen Hardware & Riset",
    summary: "Eksplorasi mikrokontroler, server Proxmox homelab, dan integrasi asisten AI lokal.",
    items: ["ESP32-C3 & OLED", "Arduino", "Proxmox & Homelab Server", "Local LLM (sedang dipelajari)", "Riset & Penulisan Esai"],
  },
];

export const sectors: Sector[] = [
  { id: "operator", number: "01", name: "Operator’s Quarters", label: "Tentang & Keahlian", description: "Profil, keahlian utama, prestasi, dan CV.", accent: "#c7b58b" },
  { id: "development", number: "02", name: "Development Bay", label: "Web & Proyek", description: "Dari ide, ke antarmuka, ke baris kode.", accent: "#8baaa4" },
  { id: "film", number: "03", name: "Film Processing Lab", label: "Fotografi & Media", description: "Merekam cahaya, warna, dan cerita visual.", accent: "#c4a17c" },
  { id: "workshop", number: "04", name: "Experimental Workshop", label: "Perangkat & IoT", description: "Ruang untuk mencoba, merakit, dan belajar.", accent: "#b8aa76" },
  { id: "research", number: "05", name: "R&D Chamber", label: "AI Lokal & Homelab", description: "Catatan dari hal-hal yang sedang dibangun.", accent: "#83aaa9" },
  { id: "transmission", number: "06", name: "Transmission Room", label: "Kontak", description: "Tempat percakapan berikutnya dimulai.", accent: "#c3b6a4" },
];

export const developmentProjects: Project[] = [
  {
    id: "personal",
    title: "SYAHDAN — Portfolio 3D Interaktif",
    category: "WEB / NEXT.JS & THREE.JS",
    description: "Website portfolio pribadi berbentuk fasilitas 3D interaktif dengan enam ruangan yang dapat dijelajahi, dilengkapi mode baca responsif untuk perangkat mobile. Dibangun dari nol menggunakan Next.js, React, TypeScript, Tailwind CSS, dan React Three Fiber, lalu di-deploy di Vercel.",
    status: "Selesai",
    url: "https://github.com/pixelzz12/syahdan-portofolio",
    illustration: "/assets/illustrations/personal-sketch-v1.webp",
    illustrationThumbnail: "/assets/illustrations/personal-sketch-thumb-v1.webp",
  },
  {
    id: "pranumerando",
    title: "Kalkulator Pranumerando",
    category: "WEB / PROYEK KELOMPOK",
    description: "Kalkulator web untuk menghitung nilai tunai anuitas pranumerando dengan pembayaran di awal periode. Dibangun dengan HTML, CSS, dan JavaScript; dilengkapi tabel perhitungan, grafik interaktif, serta fitur ekspor ke CSV dan PDF.",
    status: "Repositori tersedia",
    url: "https://github.com/pixelzz12/pranumerando-calculator",
    illustration: "/assets/illustrations/pranumerando-sketch-v1.webp",
    illustrationThumbnail: "/assets/illustrations/pranumerando-sketch-thumb-v1.webp",
  },
  {
    id: "gfest27",
    title: "Website G-Fest 27",
    category: "WEB / EVENT & REGISTRASI",
    description: "Website informasi acara dan alur registrasi peserta untuk kegiatan G-Fest 27. Menampilkan halaman utama acara serta formulir pendaftaran berbasis web. Kode sumber bersifat privat.",
    status: "Selesai",
  },
  {
    id: "presensifotoangkatan",
    title: "Presensi Foto Angkatan",
    category: "WEB / FRONTEND UTILITY",
    description: "Aplikasi web ringan untuk pencatatan presensi sesi foto angkatan, dibangun menggunakan HTML, CSS, dan JavaScript dengan antarmuka yang cepat dan praktis.",
    status: "Repositori tersedia",
    url: "https://github.com/pixelzz12/presensifotoangkatan",
  },
  {
    id: "a-letter",
    title: "A-Letter — Web Interaktif",
    category: "WEB / INTERACTIVE EXPERIENCE",
    description: "Proyek halaman surat digital interaktif berbasis HTML, CSS, dan JavaScript yang juga dilengkapi konfigurasi Dockerfile untuk deployment kontainer.",
    status: "Repositori tersedia",
    url: "https://github.com/pixelzz12/a-letter",
  },
  {
    id: "campus-expo",
    illustration: "/assets/illustrations/campus-expo-sketch-v1.webp",
    illustrationThumbnail: "/assets/illustrations/campus-expo-sketch-thumb-v1.webp",
    category: "WEB / DALAM PROSES",
    title: "Website Campus Expo",
    description: "Proyek halaman informasi dan registrasi kegiatan Campus Expo yang sedang dikerjakan. Rincian teknis dan tautan demo akan dibuka saat rilis.",
    status: "Dalam pengembangan",
  },
  {
    id: "coding",
    illustration: "/assets/illustrations/coding-sketch-v1.webp",
    illustrationThumbnail: "/assets/illustrations/coding-sketch-thumb-v1.webp",
    category: "WEB / EKSPERIMEN KODE",
    title: "Eksplorasi Web & Coding",
    description: "Kumpulan eksperimen web, utilitas frontend, dan latihan pemrograman lintas bahasa yang dipublikasikan secara bertahap di GitHub.",
    status: "Repositori tersedia",
    url: "https://github.com/pixelzz12",
  },
  {
    id: "ui-ux",
    illustration: "/assets/illustrations/ui-ux-sketch-v1.webp",
    illustrationThumbnail: "/assets/illustrations/ui-ux-sketch-thumb-v1.webp",
    category: "DESAIN / STUDI ANTARMUKA",
    title: "Eksplorasi UI/UX",
    description: "Studi tata letak, sistem desain, dan prototipe antarmuka menggunakan Figma. Studi kasus lengkap sedang disusun untuk dokumentasi.",
    status: "Aset belum tersedia",
  },
];
export const hardwareProjects: Project[] = [
  { id: "esp32-oled", title: "ESP32-C3 & OLED", description: "Eksperimen mikrokontroler ESP32-C3 Super Mini dengan animasi mata berkedip pada layar OLED I2C. Dokumentasi rangkaian dan kode sedang dirapikan.", status: "Dalam pengembangan" },
  { id: "arduino", title: "Eksperimen Arduino", description: "Catatan eksplorasi dasar mikrokontroler Arduino untuk pembacaan sensor dan prototyping elektronik.", status: "Detail menyusul" },
];
export const researchProjects: Project[] = [
  { id: "local-llm", title: "Local LLM Assistant", description: "Eksplorasi asisten berbasis model bahasa lokal untuk mendukung karakter EV secara mandiri tanpa ketergantungan API eksternal.", status: "Dalam pengembangan" },
  { id: "homelab", title: "Homelab Server", description: "Lingkungan server pribadi untuk belajar self-hosting, manajemen kontainer, dan dasar jaringan Linux.", status: "Dalam pengembangan" },
];

// Add only real, approved images and contact URLs. Empty collections intentionally render honest empty states.
export const photos: Photo[] = [];
export const photoCategories: PhotoCategory[] = ["Landscape", "Street", "Event", "Cinematic"];
export const contacts: Contact[] = [];

// Editable capacity, not a claim that photographs have been supplied.
export const photoSlots: PhotoSlot[] = [
  { id: "01", category: "Landscape", photo: null },
  { id: "02", category: "Street", photo: null },
  { id: "03", category: "Event", photo: null },
  { id: "04", category: "Cinematic", photo: null },
  { id: "05", category: "Landscape", photo: null },
  { id: "06", category: "Street", photo: null },
  { id: "07", category: "Event", photo: null },
  { id: "08", category: "Cinematic", photo: null },
  { id: "09", category: "Landscape", photo: null },
  { id: "10", category: "Street", photo: null },
  { id: "11", category: "Event", photo: null },
  { id: "12", category: "Cinematic", photo: null },
  { id: "13", category: "Landscape", photo: null },
  { id: "14", category: "Street", photo: null },
  { id: "15", category: "Event", photo: null },
  { id: "16", category: "Cinematic", photo: null },
];
export const publishedPhotos: Photo[] = [...new Map([...photos, ...photoSlots.flatMap(slot => slot.photo ? [slot.photo] : [])].map(photo => [photo.id, photo])).values()];
