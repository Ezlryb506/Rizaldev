import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Arizal Winangun — Full-Stack Developer & Systems Engineer',
    short_name: 'Arizaldev',
    description:
      'Portofolio & layanan engineering Arizal Winangun: Next.js, TypeScript, PHP/CodeIgniter 3, Computer Vision (YOLO), IoT, dan AI Coding Automation (Antigravity).',
    start_url: '/',
    display: 'standalone',
    background_color: '#0B0E11',
    theme_color: '#0B6E4F',
    lang: 'id',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
