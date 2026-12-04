export const navLinks = [
  { label: 'Work', section: 'projects' },
  { label: 'About', section: 'about' },
  { label: 'Skills', section: 'skills' },
  { label: 'Journey', section: 'journey' },
  { label: 'Achievements', section: 'achievements' },
  { label: 'Contact', section: 'contact' },
] as const;

/** Stable list used by the scroll-spy hook. "home" comes first so nothing is highlighted while the hero is in view. */
export const NAV_SECTION_IDS: string[] = ['home', ...navLinks.map((link) => link.section)];

export const footerLinks = [
  { label: 'Work', section: 'projects' },
  { label: 'About', section: 'about' },
  { label: 'Skills', section: 'skills' },
  { label: 'Achievements', section: 'achievements' },
  { label: 'Contact', section: 'contact' },
] as const;
