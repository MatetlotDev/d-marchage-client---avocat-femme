import { motion } from 'framer-motion'
import { Award, Scale, Clock } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const badges = [
  { icon: Scale, label: 'Barreau de Dinant' },
  { icon: Award, label: 'Médiatrice familiale agréée' },
  { icon: Clock, label: "Plus de 20 ans d'expérience" },
]

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative flex min-h-screen items-center overflow-hidden"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80&auto=format&fit=crop"
          alt=""
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-navy/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/50 lg:to-navy/30" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 py-32 lg:px-8 lg:py-40">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
              <span className="text-xs font-medium tracking-widest text-gold uppercase">
                Avocate & Médiatrice familiale
              </span>
            </motion.div>

            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="font-display text-4xl leading-tight font-semibold text-white md:text-5xl lg:text-[3.25rem] lg:leading-[1.15] xl:text-6xl"
            >
              Vous accompagner avec humanité dans les moments qui comptent.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl"
            >
              Avocate au Barreau de Dinant et médiatrice familiale agréée, Maître
              Christelle Lamsoul vous conseille et vous accompagne dans vos
              démarches familiales et patrimoniales.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto mt-10 max-w-sm lg:hidden"
            >
              <div
                className="absolute -inset-3 rounded-2xl border border-gold/20"
                aria-hidden="true"
              />
              <div className="overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10">
                <img
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80&auto=format&fit=crop"
                  alt="Maître Christelle Lamsoul, avocate au Barreau de Dinant"
                  className="aspect-[4/5] w-full object-cover object-top"
                  loading="eager"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 rounded-lg bg-gold/90 px-4 py-2 shadow-lg backdrop-blur-sm">
                <p className="text-xs font-semibold tracking-wide text-navy uppercase">
                  Maître Christelle Lamsoul
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 text-sm font-semibold text-navy transition-all hover:bg-gold/90 hover:shadow-xl"
              >
                Prendre rendez-vous
              </a>
              <a
                href="#expertise"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all hover:border-white hover:bg-white/10"
              >
                Découvrir mes services
              </a>
            </motion.div>

            <ScrollReveal delay={0.3} className="mt-14">
              <div className="flex flex-wrap gap-3">
                {badges.map((badge) => (
                  <div
                    key={badge.label}
                    className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 backdrop-blur-sm"
                  >
                    <badge.icon
                      size={16}
                      className="text-gold"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-white/90">
                      {badge.label}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div
              className="absolute -top-6 -right-6 h-full w-full rounded-2xl border border-gold/25"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-6 -left-6 h-3/4 w-3/4 rounded-2xl bg-gold/10 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15">
              <img
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80&auto=format&fit=crop"
                alt="Maître Christelle Lamsoul, avocate au Barreau de Dinant"
                className="aspect-[4/5] w-full object-cover object-top"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-xl bg-white/95 px-5 py-3 shadow-xl backdrop-blur-sm">
              <p className="font-display text-sm font-semibold text-navy">
                Maître Christelle Lamsoul
              </p>
              <p className="text-xs text-navy/60">
                Avocate & Médiatrice familiale
              </p>
            </div>
            <div
              className="absolute -top-4 -right-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-navy/80 backdrop-blur-sm"
              aria-hidden="true"
            >
              <Scale size={24} className="text-gold" />
            </div>
          </motion.div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="h-10 w-6 rounded-full border-2 border-white/30"
        >
          <div className="mx-auto mt-2 h-2 w-1 rounded-full bg-white/50" />
        </motion.div>
      </div>
    </section>
  )
}
