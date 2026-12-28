export type Level = 'Expert' | 'Avancé' | 'Intermédiaire'

export interface SkillGroup {
  title: string
  items: { name: string; level: Level }[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    items: [
      { name: 'Bootstrap', level: 'Expert' },
      { name: 'Angular', level: 'Avancé' },
      { name: 'Vue 3', level: 'Avancé' },
      { name: 'TypeScript', level: 'Avancé' },
      { name: 'Tailwind CSS', level: 'Intermédiaire' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'REST API', level: 'Expert' },
      { name: 'Spring Boot', level: 'Avancé' },
      { name: 'PostgreSQL / MySQL', level: 'Avancé' },
      { name: 'Hono', level: 'Intermédiaire' },
      { name: 'Supabase', level: 'Intermédiaire' },
      { name: 'Strapi', level: 'Intermédiaire' },
    ],
  },
  {
    title: 'Mobile et bureau',
    items: [
      { name: 'IONIC', level: 'Avancé' },
      { name: 'Electron JS', level: 'Intermédiaire' },
    ],
  },
  {
    title: 'Outils et DevOps',
    items: [
      { name: 'Git / GitHub / BitBucket', level: 'Avancé' },
      { name: 'Docker', level: 'Intermédiaire' },
      { name: 'Jenkins', level: 'Intermédiaire' },
      { name: 'Figma', level: 'Intermédiaire' },
      { name: 'Linux / Bash', level: 'Intermédiaire' },
    ],
  },
]
