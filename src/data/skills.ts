import type { SkillCategory } from './types';

/** Names map to brand icons in src/assets/icons/techIcons.ts (see TechIcon.tsx for aliases). */
export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Interfaces and client-side logic',
    icon: 'monitor',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'React Vite', 'Tailwind CSS', 'Chart.js', 'Leaflet'],
  },
  {
    id: 'backend',
    title: 'Backend / Systems',
    description: 'Server-side logic, APIs, and databases',
    icon: 'server',
    items: ['PHP', 'Node.js / Express', 'MySQL', 'PostgreSQL', 'Supabase', 'SQLite'],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    description: 'Cross-platform and offline-first apps',
    icon: 'smartphone',
    items: ['React Native', 'Expo', 'Android', 'Firebase'],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Everyday development workflow',
    icon: 'wrench',
    items: ['Git', 'GitHub', 'VS Code', 'XAMPP', 'Postman', 'Figma', 'Docker', 'Vercel', 'Netlify', 'Render'],
  },
  {
    id: 'ai',
    title: 'AI-Native',
    description: 'AI assistants I work with while building, debugging, and learning',
    icon: 'sparkles',
    items: ['Claude', 'ChatGPT', 'Gemini'],
  },
];
