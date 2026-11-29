export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    title: "ZannActivator",
    category: "DESKTOP APP",
    description: "Panel native buat aktivasi Windows dan Office — Online KMS 180 hari plus opsi permanen, cek status lisensi, perbaikan DISM/SFC, dan pembersihan sisa aktivasi. Semua proses jalan di dalam window, tanpa jendela hitam.",
    image: "/images/zannactivator.jpg",
    techStack: ["C#", ".NET WinForms", "PowerShell", "Windows"],
    featured: true
  },
  {
    title: "ZannOutDoor",
    category: "WEB APP",
    description: "Website bisnis dan katalog produk outdoor gear. Checkout langsung nyambung ke payment gateway, responsif di semua device.",
    image: "/images/zannoutdoor.jpg",
    techStack: ["PHP", "JS", "CSS", "HTML"],
    featured: true
  },
  {
    title: "LaporKuy",
    category: "WEB APP",
    description: "Sistem pelaporan fasilitas publik dengan integrasi AI, peta pelacakan, dan notifikasi otomatis via Telegram Bot. Deploy di Vercel, respons laporan real-time.",
    image: "/images/laporkuy.jpg?v=2",
    techStack: ["Vercel", "Telegram Bot API", "AI Integration", "Node.js"],
    githubUrl: "https://github.com/MoshiMoshh/LaporKuy",
    liveUrl: "https://laporkuy.vercel.app/",
    featured: true
  },
  {
    title: "ZannVoid Digital Platform",
    category: "WEB APP",
    description: "Platform layanan digital terintegrasi multi-payment gateway lokal — Midtrans, Paylabs, dan Duitku. Transaksi otomatis end-to-end.",
    image: "/images/zannvoid_platform.jpg",
    techStack: ["Node.js", "Supabase", "JS", "PHP", "CSS"],
    githubUrl: "https://github.com/MoshiMoshh/zannvoid-platform",
    liveUrl: "https://zannvoid.my.id",
    featured: true
  }
];
