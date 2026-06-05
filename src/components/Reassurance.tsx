import { Heart, Zap, Shield, MessageCircle } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const cards = [
  {
    icon: Heart,
    title: 'Accompagnement humain',
    description: 'Chaque situation mérite une écoute attentive.',
  },
  {
    icon: Zap,
    title: 'Réactivité',
    description: 'Réponse rapide et suivi personnalisé.',
  },
  {
    icon: Shield,
    title: 'Solutions durables',
    description: 'Recherche de solutions adaptées à chaque famille.',
  },
  {
    icon: MessageCircle,
    title: 'Médiation privilégiée',
    description: 'Favoriser le dialogue avant le conflit.',
  },
]

export default function Reassurance() {
  return (
    <section className="bg-light py-24 lg:py-32" aria-labelledby="reassurance-title">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-widest text-gold uppercase">
            Pourquoi nous faire confiance
          </p>
          <h2
            id="reassurance-title"
            className="font-display mt-3 text-3xl font-semibold text-navy md:text-4xl"
          >
            Un accompagnement à votre mesure
          </h2>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {cards.map((card, index) => (
            <ScrollReveal key={card.title} delay={index * 0.1}>
              <article className="group h-full rounded-2xl bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 inline-flex rounded-xl bg-gold/10 p-3 transition-colors group-hover:bg-gold/20">
                  <card.icon
                    size={24}
                    className="text-gold"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-xl font-semibold text-navy">
                  {card.title}
                </h3>
                <p className="mt-3 leading-relaxed text-navy/60">
                  {card.description}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
