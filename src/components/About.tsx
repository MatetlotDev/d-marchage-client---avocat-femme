import { GraduationCap, Scale, Award, FileSignature, Ear, UserCheck, Heart } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const credentials = [
  { icon: GraduationCap, text: "Licenciée en droit à l'Université de Liège" },
  { icon: Scale, text: 'Avocate au Barreau de Dinant' },
  { icon: Award, text: 'Médiatrice familiale agréée' },
  { icon: FileSignature, text: 'Signataire de la charte du droit collaboratif' },
]

const values = [
  {
    icon: Ear,
    title: "L'écoute",
    description:
      'Comprendre votre réalité avant toute recommandation juridique.',
  },
  {
    icon: UserCheck,
    title: 'Accompagnement personnalisé',
    description:
      'Une stratégie sur mesure, adaptée à vos objectifs et à votre famille.',
  },
  {
    icon: Heart,
    title: 'Solutions humaines',
    description:
      'Placer le bien-être de chacun au cœur de chaque décision.',
  },
]

export default function About() {
  return (
    <section
      id="apropos"
      className="bg-light py-24 lg:py-32"
      aria-labelledby="about-title"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80&auto=format&fit=crop"
                  alt="Maître Christelle Lamsoul, avocate"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div
                className="absolute -right-6 -bottom-6 -z-10 h-full w-full rounded-2xl border-2 border-gold/30"
                aria-hidden="true"
              />
              <div className="absolute -bottom-4 -left-4 rounded-xl bg-navy px-6 py-4 shadow-xl">
                <p className="font-display text-3xl font-bold text-gold">20+</p>
                <p className="text-xs font-medium tracking-wide text-white/80 uppercase">
                  Années d'expérience
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div>
            <ScrollReveal>
              <p className="text-sm font-semibold tracking-widest text-gold uppercase">
                À propos
              </p>
              <h2
                id="about-title"
                className="font-display mt-3 text-3xl font-semibold text-navy md:text-4xl"
              >
                Maître Christelle Lamsoul
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-navy/70">
                Forte de plus de vingt ans d'expérience, je mets mon expertise
                juridique et mes compétences en médiation au service des
                familles confrontées à des moments difficiles. Mon approche
                allie rigueur professionnelle et sensibilité humaine.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <ul className="mt-8 space-y-4" aria-label="Qualifications">
                {credentials.map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <div className="mt-0.5 rounded-lg bg-gold/10 p-2">
                      <item.icon
                        size={16}
                        className="text-gold"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="text-navy/80">{item.text}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {values.map((value, index) => (
                <ScrollReveal key={value.title} delay={0.15 + index * 0.08}>
                  <div className="rounded-xl bg-white p-5 shadow-sm">
                    <value.icon
                      size={20}
                      className="text-gold"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 text-sm font-semibold text-navy">
                      {value.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-navy/55">
                      {value.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
