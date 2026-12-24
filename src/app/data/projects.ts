/**
 * Projects. Add new projects here, no HTML changes needed.
 * Texts are in public/i18n/de.json and en.json under work.<key>.
 */
export interface Project {
  key: string; // key for translations
  title: string;
  image: string;
  technologies: string;
  github: string;
  /** Live demo. Backend projects without a deployed frontend have none. */
  live?: string;
  /** Third text block: 'learned' = what I learned, 'group' = team experience */
  third: 'learned' | 'group';
  /** Group in the projects section, each group gets its own label */
  category: 'backend' | 'frontend';
}

export const PROJECTS: Project[] = [
  {
    key: 'coderr',
    title: 'Coderr',
    image: 'img/projects/coderr.webp',
    technologies: 'Python, Django REST Framework, PostgreSQL, Docker, GitHub Actions',
    github: 'https://github.com/michael-zuend/coderr-backend',
    live: 'https://coderr.michaelzuend.ch',
    category: 'backend',
    third: 'learned',
  },
  {
    key: 'videoflix',
    title: 'Videoflix',
    image: 'img/projects/videoflix.webp',
    technologies: 'Python, Django REST Framework, PostgreSQL, Redis, FFmpeg, Docker',
    github: 'https://github.com/michael-zuend/videoflix-Backand',
    live: 'https://videoflix.michaelzuend.ch',
    category: 'backend',
    third: 'learned',
  },
  {
    key: 'quizly',
    title: 'Quizly',
    image: 'img/projects/quizly.webp',
    technologies: 'Python, Django REST Framework, Whisper, Gemini API',
    github: 'https://github.com/michael-zuend/quizly-backend',
    live: 'https://quizly.michaelzuend.ch',
    category: 'backend',
    third: 'learned',
  },
  {
    key: 'kanmind',
    title: 'KanMind',
    image: 'img/projects/kanmind.webp',
    technologies: 'Python, Django REST Framework, PostgreSQL, Docker',
    github: 'https://github.com/michael-zuend/KanMind-backend',
    live: 'https://kanmind.michaelzuend.ch',
    category: 'backend',
    third: 'learned',
  },
  {
    key: 'join',
    title: 'Join',
    image: 'img/projects/join.webp',
    technologies: 'JavaScript, HTML, CSS, Firebase, n8n, Gemini API',
    github: 'https://github.com/michael-zuend/join-main-ki',
    live: 'https://join.michaelzuend.ch',
    category: 'frontend',
    third: 'group',
  },
  {
    key: 'polloLoco',
    title: 'Pollo Loco',
    image: 'img/projects/pollo-loco.webp',
    technologies: 'JavaScript, HTML, CSS',
    github: 'https://github.com/michael-zuend/EL-Pollo-Loco',
    live: 'https://pollo-loco.michaelzuend.ch',
    category: 'frontend',
    third: 'learned',
  },
  {
    key: 'dabubble',
    title: 'DA Bubble',
    image: 'img/projects/dabubble.webp',
    technologies: 'Angular, TypeScript, Firebase, SCSS',
    github: 'https://github.com/michael-zuend/DABubble',
    live: 'https://dabubble.michaelzuend.ch',
    category: 'frontend',
    third: 'learned',
  },
];
