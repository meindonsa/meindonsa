export interface Experience {
  /** Période complète, affichée dans le détail */
  period: string
  /** Date de début abrégée, affichée dans l'historique */
  start: string
  current?: boolean
  role: string
  company: { name: string; url: string }
  desc: string
  tags: string[]
}

export const experienceData: Experience[] = [
  {
    period: 'Depuis juin 2022',
    start: 'juin 2022',
    current: true,
    role: 'Ingénieur logiciel',
    company: { name: 'OSSAS IT Gabon', url: 'https://ossas-it.com/' },
    desc: "Conception et développement d'applications web et mobile. Architecture d'APIs RESTful, revue de code, mentorat. Décisions techniques sur des systèmes à haute disponibilité.",
    tags: [
      'Git',
      'Jira',
      'MySQL',
      'IONIC',
      'Docker',
      'Angular',
      'Jenkins',
      'Confluence',
      'Bootstrap',
      'BitBucket',
      'Spring Boot',
      'HTML/SCSS/JS',
    ],
  },
  {
    period: 'Août 2021 à mai 2022',
    start: 'août 2021',
    role: 'Développeur fullstack',
    company: { name: 'jobs-conseil', url: 'https://jobs-conseil.com/' },
    desc: "Création de sites et d'applications web pour des entreprises variées. Intégration d'APIs tierces, optimisation des performances, mise en production, installation de dispositifs de contrôle d'accès et maintenance de l'outil.",
    tags: ['HTML/CSS/JS', 'Bootstrap', 'PHP', 'MySQL', 'AJAX'],
  },
  {
    period: 'Mai à juillet 2021',
    start: 'mai 2021',
    role: 'Développeur web',
    company: { name: 'Assistance Juridique A2JC', url: 'https://cabinet-mmb.com' },
    desc: "Création de sites et applications pour l'entreprise. Gestion complète des projets de la conception à la livraison. Responsable du backend.",
    tags: ['HTML/CSS/JS', 'Bootstrap', 'PHP', 'MySQL'],
  },
]
