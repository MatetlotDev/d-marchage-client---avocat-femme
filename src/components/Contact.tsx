import { useState, type FormEvent } from 'react'
import { MapPin, Phone, Smartphone, Mail, Send } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Adresse',
    value: 'Rue des Sacrements 1\n5372 Méan (Havelange)',
    href: 'https://maps.google.com/?q=Rue+des+Sacrements+1,+5372+Méan',
  },
  {
    icon: Phone,
    label: 'Téléphone',
    value: '086 32 13 64',
    href: 'tel:+3286321364',
  },
  {
    icon: Smartphone,
    label: 'Mobile',
    value: '0477 83 75 06',
    href: 'tel:+32477837506',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'christellelamsoul@skynet.be',
    href: 'mailto:christellelamsoul@skynet.be',
  },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      className="bg-white py-24 lg:py-32"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-widest text-gold uppercase">
            Contact
          </p>
          <h2
            id="contact-title"
            className="font-display mt-3 text-3xl font-semibold text-navy md:text-4xl"
          >
            Prenons contact
          </h2>
          <p className="mt-4 leading-relaxed text-navy/60">
            N'hésitez pas à me contacter pour un premier échange confidentiel
            sur votre situation.
          </p>
        </ScrollReveal>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <ScrollReveal>
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group flex items-start gap-4 rounded-xl p-4 transition-colors hover:bg-light"
                    {...(item.href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    <div className="rounded-lg bg-gold/10 p-3 transition-colors group-hover:bg-gold/20">
                      <item.icon
                        size={20}
                        className="text-gold"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-widest text-navy/50 uppercase">
                        {item.label}
                      </p>
                      <p className="mt-1 whitespace-pre-line font-medium text-navy">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="mt-8">
              <div className="overflow-hidden rounded-2xl shadow-lg">
                <iframe
                  title="Localisation du cabinet — Rue des Sacrements 1, Méan"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2535.8!2d5.15!3d50.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zUnVlIGRlcyBTYWNyZW1lbnRzIDEsIDUzNzIgTcOpYW4!5e0!3m2!1sfr!2sbe!4v1"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                />
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.1} direction="right">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-light p-8 shadow-sm lg:p-10"
              aria-label="Formulaire de contact"
            >
              {submitted ? (
                <div
                  className="flex h-full min-h-[400px] flex-col items-center justify-center text-center"
                  role="status"
                >
                  <div className="mb-4 rounded-full bg-gold/15 p-4">
                    <Send size={28} className="text-gold" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-navy">
                    Message envoyé
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-navy/60">
                    Merci pour votre message. Je vous recontacterai dans les
                    meilleurs délais.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="prenom"
                        className="mb-1.5 block text-sm font-medium text-navy"
                      >
                        Prénom
                      </label>
                      <input
                        type="text"
                        id="prenom"
                        name="prenom"
                        required
                        autoComplete="given-name"
                        className="w-full rounded-lg border border-navy/10 bg-white px-4 py-3 text-sm text-navy transition-colors focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="nom"
                        className="mb-1.5 block text-sm font-medium text-navy"
                      >
                        Nom
                      </label>
                      <input
                        type="text"
                        id="nom"
                        name="nom"
                        required
                        autoComplete="family-name"
                        className="w-full rounded-lg border border-navy/10 bg-white px-4 py-3 text-sm text-navy transition-colors focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium text-navy"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      autoComplete="email"
                      className="w-full rounded-lg border border-navy/10 bg-white px-4 py-3 text-sm text-navy transition-colors focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="telephone"
                      className="mb-1.5 block text-sm font-medium text-navy"
                    >
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      id="telephone"
                      name="telephone"
                      autoComplete="tel"
                      className="w-full rounded-lg border border-navy/10 bg-white px-4 py-3 text-sm text-navy transition-colors focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="sujet"
                      className="mb-1.5 block text-sm font-medium text-navy"
                    >
                      Sujet
                    </label>
                    <select
                      id="sujet"
                      name="sujet"
                      className="w-full rounded-lg border border-navy/10 bg-white px-4 py-3 text-sm text-navy transition-colors focus:border-gold focus:outline-none"
                    >
                      <option value="famille">Droit de la famille</option>
                      <option value="mediation">Médiation familiale</option>
                      <option value="biens">Droit des biens</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-medium text-navy"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      className="w-full resize-none rounded-lg border border-navy/10 bg-white px-4 py-3 text-sm text-navy transition-colors focus:border-gold focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-navy px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-navy/90 hover:shadow-lg"
                  >
                    <Send size={16} aria-hidden="true" />
                    Envoyer le message
                  </button>

                  <p className="mt-4 text-center text-xs text-navy/45">
                    Vos données sont traitées de manière confidentielle,
                    conformément au RGPD.
                  </p>
                </>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
