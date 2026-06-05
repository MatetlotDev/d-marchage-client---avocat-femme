import {
  Smile,
  PiggyBank,
  Timer,
  Users,
  Phone,
  Calendar,
  MessageSquare,
  FileCheck,
  Handshake,
} from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const advantages = [
  {
    icon: Smile,
    title: 'Moins de stress',
    description:
      "Un cadre bienveillant qui réduit la tension et favorise l'écoute mutuelle.",
  },
  {
    icon: PiggyBank,
    title: 'Moins de coûts',
    description:
      'Une alternative économique aux longues procédures judiciaires.',
  },
  {
    icon: Timer,
    title: 'Plus rapide',
    description:
      'Des solutions trouvées en quelques séances, à votre rythme.',
  },
  {
    icon: Users,
    title: 'Préservation des relations',
    description:
      'Maintenir des liens sains, essentiels lorsque des enfants sont concernés.',
  },
]

const timeline = [
  {
    icon: Phone,
    step: '01',
    title: 'Premier contact',
    description:
      'Échange téléphonique pour comprendre votre situation et vos attentes.',
  },
  {
    icon: Calendar,
    step: '02',
    title: "Séance d'information",
    description:
      'Présentation du processus de médiation et vérification de son adéquation.',
  },
  {
    icon: MessageSquare,
    step: '03',
    title: 'Séances de médiation',
    description:
      'Rencontres encadrées pour exprimer vos besoins et explorer des solutions.',
  },
  {
    icon: FileCheck,
    step: '04',
    title: 'Accord formalisé',
    description:
      "Rédaction d'un protocole d'accord adapté à votre situation familiale.",
  },
  {
    icon: Handshake,
    step: '05',
    title: 'Suivi & concrétisation',
    description:
      'Accompagnement pour la mise en œuvre durable de vos engagements.',
  },
]

export default function Mediation() {
  return (
    <section
      id="mediation"
      className="relative overflow-hidden bg-navy py-24 lg:py-32"
      aria-labelledby="mediation-title"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-5"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, #C8A96B 0%, transparent 50%), radial-gradient(circle at 80% 20%, #C8A96B 0%, transparent 40%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto mb-16 max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-widest text-gold uppercase">
            Notre spécialité
          </p>
          <h2
            id="mediation-title"
            className="font-display mt-3 text-3xl font-semibold text-white md:text-4xl lg:text-5xl"
          >
            Privilégier le dialogue pour construire des solutions durables
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            En tant que médiatrice familiale agréée, je vous propose une
            approche constructive qui place l'humain au centre de chaque
            décision.
          </p>
        </ScrollReveal>

        <div className="mb-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.1}>
              <article className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all hover:border-gold/30 hover:bg-white/10">
                <div className="mb-5 inline-flex rounded-xl bg-gold/15 p-3">
                  <item.icon
                    size={22}
                    className="text-gold"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  {item.description}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <h3 className="font-display mb-12 text-center text-2xl font-semibold text-white md:text-3xl">
            Le processus de médiation
          </h3>
        </ScrollReveal>

        <div className="relative">
          <div
            className="absolute top-8 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-8 lg:grid-cols-5">
            {timeline.map((item, index) => (
              <ScrollReveal key={item.step} delay={index * 0.12}>
                <div className="relative text-center">
                  <div className="relative z-10 mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-navy">
                    <item.icon
                      size={22}
                      className="text-gold"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-gold">
                    ÉTAPE {item.step}
                  </span>
                  <h4 className="font-display mt-2 text-base font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ScrollReveal delay={0.3} className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-gold px-10 py-4 text-sm font-semibold text-navy transition-all hover:bg-gold/90 hover:shadow-xl"
          >
            Découvrir la médiation familiale
          </a>
        </ScrollReveal>
      </div>
    </section>
  )
}
