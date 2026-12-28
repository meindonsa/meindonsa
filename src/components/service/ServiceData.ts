export interface Service {
  method: string
  description: string
  stack: string[]
}

export const services: Service[] = [
  {
    method: 'applicationsWeb',
    description:
      "SPA, SSR et APIs REST. De la base de données au frontend, je conçois et code l'ensemble de l'architecture.",
    stack: ['Angular', 'Vue 3', 'TypeScript', 'Spring Boot'],
  },
  {
    method: 'applicationsMobiles',
    description:
      "Apps iOS et Android avec IONIC, à partir d'une seule base de code. UX native, performances optimisées.",
    stack: ['IONIC'],
  },
  {
    method: 'applicationsBureau',
    description: "Windows, Mac ou Linux, à partir d'une seule base de code robuste.",
    stack: ['Electron JS'],
  },
  {
    method: 'apisEtMicroservices',
    description:
      'Des APIs robustes, documentées et sécurisées. Authentification JWT/OAuth, MFA, webhooks.',
    stack: ['Spring Boot', 'Hono', 'PostgreSQL', 'MySQL'],
  },
  {
    method: 'interfaces',
    description:
      'Intégration Figma, bibliothèques de composants, animations soignées. Accessibilité et performance comme standards.',
    stack: ['Figma', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    method: 'auditEtOptimisation',
    description:
      'Analyse de code, optimisation des performances, sécurité et réduction de la dette technique.',
    stack: ['Docker', 'Jenkins', 'Git', 'Linux'],
  },
]
