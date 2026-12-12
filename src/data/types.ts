export const PROJECT_FILTERS = [
  "All",
  "Web",
  "Mobile",
  "Management Systems",
  "Monitoring Systems",
  "Team Projects",
  "Academic Projects",
] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number];
export type ProjectCategory = Exclude<ProjectFilter, "All">;

/** Which wireframe the screenshot placeholder draws until real screenshots are added. */
export type ProjectVisualKind = "dashboard" | "events" | "map" | "mobile";

export type Project = {
  /** URL segment and screenshot folder name: /projects/<slug> ↔ src/assets/images/projects/<slug>/ */
  slug: string;
  shortTitle: string;
  title: string;
  /** Short project type shown on cards, e.g. "Management System" */
  type: string;
  visual: ProjectVisualKind;
  /** One-sentence description used on the project card */
  summary: string;
  /** Longer description used at the top of the case study */
  overview: string;
  categories: ProjectCategory[];
  technologies: string[];
  /** Three short points shown on the card */
  highlights: string[];
  /** Full feature list shown in the case study */
  features: string[];
  /** Only list security practices that the repository actually implements */
  security?: string[];
  problem: string;
  solution: string;
  role: string;
  /** Set for projects built with a team: who I was on it, shown on the card and the case study. */
  team?: {
    /** Short badge text, e.g. "Team project" */
    label: string;
    /** One factual sentence about the team and my part in it */
    note: string;
  };
  challenges: string[];
  learned: string[];
  /** Public repository. Leave it out for private/team repositories. */
  github?: string;
  /** Shown instead of the repository name when there is no public repository */
  repoNote?: string;
  demo?: string;
  /** Extra line shown in the "How to use" section until how-to videos are added */
  mediaNote?: string;
  /**
   * Set when screenshots and recordings must not be published (e.g. a confidential team project).
   * The text explains why; the case study then shows wireframe illustrations and the app flow in words.
   * Don't add images to src/assets/images/projects/<slug>/ for such a project.
   */
  confidential?: string;
  /** Screen-by-screen walkthrough in words, shown as "App flow" in the case study */
  flow?: Array<{ screen: string; detail: string }>;
};

export type SkillIconKey =
  | "monitor"
  | "server"
  | "smartphone"
  | "wrench"
  | "sparkles";

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  icon: SkillIconKey;
  items: string[];
};

export type ServiceIconKey =
  | "globe"
  | "layers"
  | "layout-dashboard"
  | "palette"
  | "smartphone";

export type Service = {
  title: string;
  description: string;
  icon: ServiceIconKey;
  /** Project slugs that demonstrate this area */
  examples?: string[];
  /** Shown instead of examples when there is no project yet */
  status?: string;
};

export type JourneyItem = {
  period: string;
  title: string;
  description: string;
};

export type Profile = {
  name: string;
  initials: string;
  role: string;
  badge: string;
  headline: string;
  intro: string;
  closing: string;
  location: string;
  /** Public contact email. Leave empty to hide it (and the mailto flow) until you add one. */
  email: string;
  github: string;
  githubUsername: string;
  /** Full LinkedIn profile URL. Leave empty to hide it. */
  linkedin: string;
  focus: string[];
  education: {
    degree: string;
    /** Short form used in the hero code panel, e.g. "BSIT" */
    short: string;
    level: string;
    campus: string;
    status: string;
  };
  currentlyLearning: string[];
  about: {
    title: string;
    paragraphs: string[];
  };
  contact: {
    title: string;
    text: string;
  };
};

export type AchievementKind = "award" | "certificate";

export type Achievement = {
  id: string;
  kind: AchievementKind;
  title: string;
  /** Who awarded or issued it */
  issuer: string;
  /** Shown exactly as on the document, e.g. "August 27, 2025" or "1st Sem, AY 2024–2025" */
  date: string;
  /** Short badge on the card, e.g. "Rank 2" or "Participation" */
  badge: string;
  /** One factual line taken from the document itself */
  detail: string;
  image: string;
};
