/**
 * Skill icons. Files are in public/assets/icons/<icon>.svg.
 * The backend icons (Python, Django, PostgreSQL, Docker, Linux) come from
 * Simple Icons (simpleicons.org, CC0), recolored to the theme green.
 */
export interface Skill {
  name: string;
  icon: string;
}

export const SKILLS: Skill[] = [
  { name: 'Angular', icon: 'angular' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'HTML', icon: 'html' },
  { name: 'CSS', icon: 'css' },
  { name: 'Python', icon: 'python' },
  { name: 'Django', icon: 'django' },
  { name: 'REST-API', icon: 'api' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Linux', icon: 'linux' },
  { name: 'Firebase', icon: 'firebase' },
  { name: 'Git', icon: 'git' },
  { name: 'Scrum', icon: 'scrum' },
  { name: 'Material Design', icon: 'material' },
];
