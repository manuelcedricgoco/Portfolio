import { ArrowLeftRight, Bell, Code, CodeXml, FileText, Navigation, QrCode, Rotate3d, ScanFace, type LucideIcon } from 'lucide-react';
import { techIconPaths } from '@/assets/icons/techIcons';

/** Display names that share another technology's glyph. */
const ALIASES: Record<string, string> = {
  'React Vite': 'Vite',
  'Node.js / Express': 'Node.js',
  'React Native': 'React',
  'React Native CLI': 'React',
  'Supabase (PostgreSQL)': 'Supabase',
  'MySQL / MariaDB': 'MySQL',
};

/** Technologies without a brand glyph fall back to a neutral Lucide icon. */
const FALLBACKS: Record<string, LucideIcon> = {
  'VS Code': CodeXml,
  'QR Code': QrCode,
  SweetAlert2: Bell,
  'face-api.js': ScanFace,
  Pannellum: Rotate3d,
  PDFKit: FileText,
  'React Navigation': Navigation,
  Axios: ArrowLeftRight,
};

/** Glyphs not drawn on the default 24×24 grid. */
const VIEW_BOXES: Record<string, string> = { ChatGPT: '0 0 512 512' };

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const path = techIconPaths[ALIASES[name] ?? name];

  if (path) {
    return (
      <svg viewBox={VIEW_BOXES[name] ?? '0 0 24 24'} fill="currentColor" aria-hidden="true" focusable="false" className={className}>
        <path d={path} />
      </svg>
    );
  }

  const Fallback = FALLBACKS[name] ?? Code;
  return <Fallback className={className} aria-hidden="true" />;
}
