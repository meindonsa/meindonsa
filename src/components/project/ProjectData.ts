import type { Component } from 'vue'
import { GitHub } from '@/shared/SocialNetwork.ts'
import PureVuePreview from '@/components/project/previews/PureVuePreview.vue'
import SecurityStoragePreview from '@/components/project/previews/SecurityStoragePreview.vue'
import SpaceIconsPreview from '@/components/project/previews/SpaceIconsPreview.vue'
import TsiliPreview from '@/components/project/previews/TsiliPreview.vue'

export interface Project {
  title: string
  initials: string
  color: string
  /** Version ou contenu, affiché sous le titre */
  detail: string
  tags: string[]
  desc: string
  /** Le premier lien est mis en avant */
  links: { label: string; href: string }[]
  preview: Component
}

export const projects: Project[] = [
  {
    title: 'Tsili',
    initials: 'Ts',
    color: '#0a7f7d',
    detail: '1.4.0',
    tags: ['Kotlin', 'Gradle', 'IntelliJ Platform'],
    desc: 'Plugin de gestion de tâches pour les IDE JetBrains. Les tâches se partagent entre toutes vos IDE et se relient à une ligne de code, en stockage local, sans compte ni serveur.',
    links: [
      { label: 'Télécharger', href: `${GitHub.href}/tsili/releases/latest` },
      { label: 'Code source', href: `${GitHub.href}/tsili` },
    ],
    preview: TsiliPreview,
  },
  {
    title: 'Space Icônes',
    initials: 'Sp',
    color: '#8a4e00',
    detail: '313 icônes',
    tags: ['TypeScript', 'svg-sprite'],
    desc: "Librairie d'icônes légère et simple d'utilisation, qui fonctionne avec tous les frameworks web.",
    links: [{ label: 'Code source', href: `${GitHub.href}/space-icon` }],
    preview: SpaceIconsPreview,
  },
  {
    title: 'PureVue',
    initials: 'Pv',
    color: '#1b55a3',
    detail: '26 composants',
    tags: ['Vue 3', 'Tailwind CSS'],
    desc: "Librairie d'UI pour Vue, inspirée des succès de PrimeVue mais également de ses manquements.",
    links: [{ label: 'Code source', href: `${GitHub.href}/purevue` }],
    preview: PureVuePreview,
  },
  {
    title: 'Security Storage',
    initials: 'Se',
    color: '#6b3fa0',
    detail: '2.0.0',
    tags: ['TypeScript', 'Crypto-js', 'LZ-String', 'Rollup'],
    desc: "Librairie JS de chiffrement et d'enregistrement de données en local storage. Utilisable dans tous vos projets et frameworks JS.",
    links: [{ label: 'Code source', href: `${GitHub.href}/security-storage` }],
    preview: SecurityStoragePreview,
  },
]
