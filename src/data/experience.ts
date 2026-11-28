export interface ExperienceItem {
  role: string;
  company: string;
  category: string;
  description: string;
  technologies: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Frontend Web (Hobbyist)',
    company: 'Personal Projects',
    category: 'Web UI',
    description:
      'Bikin portfolio (kayak ZannOrbit) pakai Vite, Tailwind, dan animasi scroll sebatas untuk UI yang clean dan responsif.',
    technologies: ['Vite', 'Tailwind CSS', 'React', 'Animation'],
  },
  {
    role: 'Game Server Admin',
    company: 'Cloud VPS & Self-Hosted',
    category: 'Infrastructure',
    description:
      'Setup dan ngurusin node server game pakai Pterodactyl Panel di cloud VPS.',
    technologies: ['Pterodactyl Panel', 'Linux', 'Cloud VPS', 'Networking'],
  },
  {
    role: 'UI Automation',
    company: 'Personal Automation',
    category: 'Automation',
    description:
      'Bikin script bot otomatis (Python/Flutter) di emulator Android buat jalanin task yang repetitif.',
    technologies: ['Python', 'Flutter', 'Android Emulator', 'Bot Scripting'],
  },
  {
    role: 'Desktop App Dev',
    company: 'Inventory Project',
    category: 'Desktop',
    description:
      'Bikin aplikasi inventori barang sederhana pakai VB.NET dan database MySQL buat gantiin catetan manual.',
    technologies: ['VB.NET', '.NET', 'MySQL', 'Windows'],
  },
  {
    role: 'Web CRUD Systems',
    company: 'Web Information Systems',
    category: 'Backend',
    description:
      'Ngerjain project sistem data dan informasi berbasis web pakai PHP dan Laravel.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'CRUD'],
  },
  {
    role: 'AI Integrator',
    company: 'Workflow & Tooling',
    category: 'AI & LLM',
    description:
      'Manfaatin API LLM (Claude, DeepSeek) buat disambungin ke script biar ngebantu ngecek kode atau otomatisasi.',
    technologies: ['Claude API', 'DeepSeek API', 'Node.js', 'Automation'],
  },
  {
    role: 'JS Deobfuscation (Learning)',
    company: 'Reverse Engineering Study',
    category: 'Learning',
    description:
      'Belajar bedah dan baca logic kode JavaScript yang disembunyiin (obfuscated) pakai Babel AST.',
    technologies: ['JavaScript', 'Babel AST', 'Deobfuscation'],
  },
  {
    role: 'Ketua OSIS (Leadership)',
    company: 'SMKS Bhakti Insani Bogor',
    category: 'Leadership',
    description:
      'Mimpin koordinasi acara sekolah dan ngurusin birokrasi serta komunikasi dari siswa ke guru.',
    technologies: ['Leadership', 'Event Coordination', 'Communication'],
  },
  {
    role: 'Bot & Digital Services',
    company: 'ZannVoid Digital',
    category: 'Digital Services',
    description:
      'Ngejalanin script bot (kayak Lucifer di Growtopia) dan jualan layanan bot atau AI skala kecil secara online.',
    technologies: ['Lucifer Script', 'Growtopia', 'Bot Services', 'AI Tools'],
  },
  {
    role: 'Basic Video Editing',
    company: 'Toko & Sekolah',
    category: 'Media',
    description:
      'Ngedit video toko dan sekolah (gaya motion graphic atau cinematic sederhana) sebatas cut, sambung klip, dan nambahin teks standar.',
    technologies: ['Video Editing', 'Motion Graphic', 'Cutting & Text'],
  },
];
