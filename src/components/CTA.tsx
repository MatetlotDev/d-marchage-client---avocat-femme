import ScrollReveal from './ScrollReveal'

export default function CTA() {
  return (
    <section
      className="relative overflow-hidden bg-navy py-24 lg:py-28"
      aria-labelledby="cta-title"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 30% 50%, #C8A96B 0%, transparent 60%)',
        }}
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
        <ScrollReveal>
          <h2
            id="cta-title"
            className="font-display text-3xl font-semibold text-white md:text-4xl lg:text-5xl"
          >
            Besoin d'un accompagnement juridique ?
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            Prenons le temps d'échanger sur votre situation lors d'un premier
            rendez-vous.
          </p>
          <a
            href="#contact"
            className="mt-10 inline-flex items-center justify-center rounded-full bg-gold px-10 py-4 text-sm font-semibold text-navy transition-all hover:bg-gold/90 hover:shadow-xl"
          >
            Prendre rendez-vous
          </a>
        </ScrollReveal>
      </div>
    </section>
  )
}
