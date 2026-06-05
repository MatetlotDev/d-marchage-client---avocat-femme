import { Phone, Search, Target, HeartHandshake } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const steps = [
  {
    icon: Phone,
    step: '01',
    title: 'Prise de contact',
    description:
      "Contactez-moi par téléphone ou via le formulaire. Nous convenons d'un premier rendez-vous dans les meilleurs délais.",
  },
  {
    icon: Search,
    step: '02',
    title: 'Analyse de votre situation',
    description:
      "Lors de notre entretien, j'écoute attentivement votre histoire et examine les éléments de votre dossier.",
  },
  {
    icon: Target,
    step: '03',
    title: "Définition d'une stratégie",
    description:
      "Ensemble, nous définissons un plan d'action clair, adapté à vos objectifs et à votre situation familiale.",
  },
  {
    icon: HeartHandshake,
    step: '04',
    title: 'Accompagnement personnalisé',
    description:
      'Je vous guide à chaque étape — négociation, médiation ou procédure — avec transparence et disponibilité.',
  },
]

export default function Process() {
  return (
    <section
      className="bg-white py-24 lg:py-32"
      aria-labelledby="process-title"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-widest text-gold uppercase">
            Votre parcours
          </p>
          <h2
            id="process-title"
            className="font-display mt-3 text-3xl font-semibold text-navy md:text-4xl"
          >
            Comment se déroule un premier rendez-vous ?
          </h2>
          <p className="mt-4 leading-relaxed text-navy/60">
            Un processus simple et rassurant, pensé pour vous permettre de
            prendre les bonnes décisions en toute sérénité.
          </p>
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <ScrollReveal key={step.step} delay={index * 0.12}>
              <article className="relative h-full text-center">
                {index < steps.length - 1 && (
                  <div
                    className="absolute top-10 left-[calc(50%+40px)] hidden h-px w-[calc(100%-80px)] bg-gradient-to-r from-gold/40 to-gold/10 lg:block"
                    aria-hidden="true"
                  />
                )}
                <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-light ring-4 ring-gold/20">
                  <step.icon
                    size={28}
                    className="text-gold"
                    aria-hidden="true"
                  />
                  <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-navy text-xs font-bold text-gold">
                    {step.step}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy/60">
                  {step.description}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
