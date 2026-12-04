import type { Achievement } from './types';
import rank2 from '@/assets/images/achievements/01-top-performing-rank-2-2025-2026.webp';
import rank14 from '@/assets/images/achievements/02-top-performing-rank-14-2024-2025.webp';
import rank8 from '@/assets/images/achievements/03-top-performing-rank-8-1st-sem-2024-2025.webp';
import wifi from '@/assets/images/achievements/04-wifi-configuration-and-ip-address.webp';
import figma from '@/assets/images/achievements/05-figma-101-ui-ux-design.webp';
import webDev from '@/assets/images/achievements/06-web-development-fundamentals.webp';
import asys from '@/assets/images/achievements/07-a-sys-online-seminar.webp';
import itBeyondTech from '@/assets/images/achievements/08-it-beyond-tech-ethics-growth-real-world-insights.webp';

const OMSC = 'Occidental Mindoro State College';
const EPCPS = 'Ethel Programming Computer Programming Services';

/** Newest first. Everything here is copied from the award or certificate itself. */
export const awards: Achievement[] = [
  {
    id: 'top-performing-2025-2026',
    kind: 'award',
    title: 'Top Performing Student',
    issuer: `${OMSC} · BSIT`,
    date: 'Second Year, 1st Sem AY 2025–2026',
    badge: 'Rank 2',
    detail: 'Recognized among the top performing Bachelor of Science in Information Technology students.',
    image: rank2,
  },
  {
    id: 'top-performing-2024-2025',
    kind: 'award',
    title: 'Top Performing Student',
    issuer: `${OMSC}, Mamburao Campus · BSIT`,
    date: 'Academic Year 2024–2025',
    badge: 'Rank 14',
    detail: 'Recognized among the top performing Bachelor of Science in Information Technology students.',
    image: rank14,
  },
  {
    id: 'top-performing-1st-sem-2024-2025',
    kind: 'award',
    title: 'Top Performing Student',
    issuer: `${OMSC} · BSIT 1-E`,
    date: '1st Sem AY 2024–2025',
    badge: 'Rank 8',
    detail: 'Recognized among the top performing Bachelor of Science in Information Technology students.',
    image: rank8,
  },
];

export const certificates: Achievement[] = [
  {
    id: 'it-beyond-tech',
    kind: 'certificate',
    title: 'IT Beyond Tech: Ethics, Growth, and Real-World Insights',
    issuer: 'Occidental Mindoro State University, Mamburao Campus · BSIT',
    date: 'November 26, 2026',
    badge: 'Participation',
    detail: 'Webinar conducted under the subject Social and Professional Issues at OMSU Mamburao Campus.',
    image: itBeyondTech,
  },
  {
    id: 'wifi-ip-address',
    kind: 'certificate',
    title: 'Wi-Fi Configuration and IP Address of Computer Networking',
    issuer: EPCPS,
    date: 'August 27, 2025',
    badge: 'Participation',
    detail: 'Online session held via Google Meet.',
    image: wifi,
  },
  {
    id: 'figma-101',
    kind: 'certificate',
    title: 'Figma 101: Getting Started with UI/UX Design',
    issuer: EPCPS,
    date: 'August 25, 2025',
    badge: 'Participation',
    detail: 'Online session held via Google Meet.',
    image: figma,
  },
  {
    id: 'web-development-fundamentals',
    kind: 'certificate',
    title: 'Web Development Fundamentals, Day 1',
    issuer: EPCPS,
    date: 'August 9, 2025',
    badge: 'Completion',
    detail: 'Introduction to HTML, CSS, and basic website structure. 2 hours, online via Google Meet.',
    image: webDev,
  },
  {
    id: 'a-sys-online-seminar',
    kind: 'certificate',
    title: 'A-sys Online Seminar',
    issuer: 'A-sys',
    date: 'July 25, 2025',
    badge: 'Achievement',
    detail: 'Recognized for outstanding performance and dedication in the online seminar.',
    image: asys,
  },
];
