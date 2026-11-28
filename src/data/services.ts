export interface Service {
  title: string;
  description: string;
  image: string;
}

export const SERVICES: Service[] = [
  {
    title: 'Web Development',
    description:
      'Bikin website dari nol pakai stack modern seperti React, Next.js, Laravel, atau Node.js. Fokus ke performa dan arsitektur yang scalable.',
    image: '/images/services/web-development.png?v=2',
  },
  {
    title: 'UI Design',
    description:
      'Desain antarmuka yang bersih, intuitif, dan terasa rapi. Bukan template, tiap elemen dirancang sesuai kebutuhan produk.',
    image: '/images/services/ui-design.png',
  },
  {
    title: 'Dashboard',
    description:
      'Dashboard admin dan data visualization yang gampang dipakai. Integrasi real-time data, chart, dan manajemen konten.',
    image: '/images/services/dashboard.png',
  },
  {
    title: 'Landing Page',
    description:
      'Landing page yang cepat, engaging, dan dioptimasi buat konversi. Animasi smooth tanpa ngorbanin loading time.',
    image: '/images/services/landing-page.png',
  },
  {
    title: 'API Development',
    description:
      'RESTful API yang solid buat nyambungin frontend, mobile app, atau integrasi third-party kayak payment gateway dan bot Telegram.',
    image: '/images/services/api-development.png',
  },
  {
    title: 'Website Optimization',
    description:
      'Audit performa, perbaikan SEO, dan aksesibilitas buat website yang udah jalan agar cepat dan stabil di semua perangkat.',
    image: '/images/services/website-optimization.png',
  },
];
