import { useState } from 'react'
import {
  Users,
  HeartCrack,
  Home,
  Baby,
  Coins,
  Search,
  FileQuestion,
  HandHeart,
  Building2,
  Key,
  Landmark,
  AlertTriangle,
  Wallet,
  Scale,
  Handshake,
  Sparkles,
  ArrowRight,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

interface ExpertiseCard {
  icon: LucideIcon
  title: string
  description: string
  category: string
}

const expertiseCards: ExpertiseCard[] = [
  {
    icon: Users,
    title: 'Droit de la famille',
    description:
      'Conseil et représentation dans toutes les questions relatives à la vie familiale.',
    category: 'famille',
  },
  {
    icon: HeartCrack,
    title: 'Divorce',
    description:
      'Accompagnement complet dans les procédures de divorce, amiable ou contentieux.',
    category: 'famille',
  },
  {
    icon: HeartCrack,
    title: 'Séparation',
    description:
      "Régularisation de votre situation lors d'une séparation de fait ou de droit.",
    category: 'famille',
  },
  {
    icon: Home,
    title: 'Hébergement des enfants',
    description:
      "Défense de l'intérêt supérieur de l'enfant dans les questions de résidence.",
    category: 'famille',
  },
  {
    icon: Coins,
    title: 'Pension alimentaire',
    description:
      'Fixation, révision ou recouvrement de pensions alimentaires pour enfants ou ex-conjoint.',
    category: 'famille',
  },
  {
    icon: Baby,
    title: 'Filiation',
    description:
      'Établissement et contestation des liens de filiation entre parents et enfants.',
    category: 'famille',
  },
  {
    icon: Search,
    title: 'Recherche de paternité',
    description:
      'Accompagnement dans les démarches visant à établir ou reconnaître la paternité.',
    category: 'famille',
  },
  {
    icon: FileQuestion,
    title: 'Contestation de filiation',
    description:
      'Représentation dans les procédures de contestation ou déclinaison de filiation.',
    category: 'famille',
  },
  {
    icon: HandHeart,
    title: 'Adoption',
    description:
      "Conseil juridique pour les démarches d'adoption nationale ou internationale.",
    category: 'famille',
  },
  {
    icon: Building2,
    title: 'Baux',
    description:
      'Rédaction, analyse et litiges relatifs aux contrats de location résidentielle.',
    category: 'biens',
  },
  {
    icon: Key,
    title: 'Vente immobilière',
    description:
      'Sécurisation juridique de vos transactions immobilières et actes notariés.',
    category: 'biens',
  },
  {
    icon: Landmark,
    title: 'Litiges patrimoniaux',
    description:
      'Résolution des conflits liés au partage et à la gestion du patrimoine familial.',
    category: 'biens',
  },
  {
    icon: AlertTriangle,
    title: 'Règlement collectif de dettes',
    description:
      'Accompagnement dans les procédures de réorganisation de vos dettes.',
    category: 'biens',
  },
  {
    icon: Wallet,
    title: 'Surendettement',
    description:
      'Conseil et représentation face aux situations de surendettement personnel.',
    category: 'biens',
  },
  {
    icon: Scale,
    title: 'Accompagnement juridique',
    description:
      'Suivi personnalisé à chaque étape de votre parcours juridique.',
    category: 'general',
  },
  {
    icon: Handshake,
    title: 'Médiation familiale',
    description:
      'Facilitation du dialogue pour trouver des accords durables entre les parties.',
    category: 'mediation',
  },
  {
    icon: Sparkles,
    title: 'Résolution amiable des conflits',
    description:
      'Privilégier des solutions négociées avant toute procédure judiciaire.',
    category: 'mediation',
  },
  {
    icon: HandHeart,
    title: 'Accords familiaux durables',
    description:
      'Élaboration de conventions adaptées à la réalité de votre famille.',
    category: 'mediation',
  },
]

const categories = [
  { id: 'all', label: 'Tous' },
  { id: 'famille', label: 'Droit de la famille' },
  { id: 'biens', label: 'Droit des biens' },
  { id: 'mediation', label: 'Médiation' },
]

export default function Expertise() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered =
    activeCategory === 'all'
      ? expertiseCards
      : expertiseCards.filter((c) => c.category === activeCategory)

  return (
    <section
      id="expertise"
      className="bg-white py-24 lg:py-32"
      aria-labelledby="expertise-title"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-widest text-gold uppercase">
            Compétences
          </p>
          <h2
            id="expertise-title"
            className="font-display mt-3 text-3xl font-semibold text-navy md:text-4xl"
          >
            Domaines d'expertise
          </h2>
          <p className="mt-4 leading-relaxed text-navy/60">
            Une expertise complète en droit familial, patrimonial et en médiation
            pour vous guider avec clarté et bienveillance.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div
            className="mb-12 flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Filtrer par domaine"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-navy text-white shadow-md'
                    : 'bg-light text-navy/70 hover:bg-navy/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((card, index) => (
            <ScrollReveal key={card.title} delay={(index % 3) * 0.08}>
              <article className="group flex h-full flex-col rounded-2xl border border-navy/5 bg-light p-7 transition-all duration-500 hover:border-gold/30 hover:bg-white hover:shadow-xl">
                <div className="mb-5 inline-flex rounded-xl bg-white p-3 shadow-sm transition-colors group-hover:bg-gold/10">
                  <card.icon
                    size={22}
                    className="text-gold"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-lg font-semibold text-navy">
                  {card.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/60">
                  {card.description}
                </p>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-colors hover:text-navy"
                >
                  En savoir plus
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
