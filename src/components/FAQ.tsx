import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollReveal from './ScrollReveal'

const faqs = [
  {
    question: 'Comment prendre rendez-vous ?',
    answer:
      'Vous pouvez me contacter par téléphone au 086 32 13 64 ou au 0477 83 75 06, par e-mail à christellelamsoul@skynet.be, ou via le formulaire de contact ci-dessous. Je vous propose un premier rendez-vous dans les meilleurs délais.',
  },
  {
    question: 'Quels documents apporter ?',
    answer:
      "Pour un premier entretien, apportez les documents relatifs à votre situation : acte de mariage, jugements existants, conventions, relevés financiers, correspondances importantes. Si vous n'avez pas tous les documents, ce n'est pas un obstacle : nous ferons le point ensemble.",
  },
  {
    question: 'Combien coûte une consultation ?',
    answer:
      "Les honoraires sont communiqués en toute transparence lors du premier contact. Le tarif dépend de la nature et de la complexité de votre dossier. Un devis détaillé vous sera proposé avant tout engagement.",
  },
  {
    question: "Puis-je bénéficier d'une médiation ?",
    answer:
      "La médiation familiale est accessible à tous les couples ou parents souhaitant résoudre leurs différends à l'amiable. Lors du premier entretien, nous évaluons ensemble si cette voie est adaptée à votre situation.",
  },
  {
    question: 'Intervenez-vous en dehors de la région ?',
    answer:
      "Mon cabinet est situé à Méan (Havelange), mais j'interviens régulièrement dans toute la province de Namur et au-delà. Des rendez-vous peuvent également être organisés selon vos contraintes.",
  },
  {
    question: 'Quels sont les délais ?',
    answer:
      "Je m'engage à vous répondre rapidement, généralement sous 48 heures ouvrables. Les délais de traitement de votre dossier dépendent de sa complexité et des délais judiciaires éventuels, que je vous explique clairement dès le départ.",
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      className="bg-light py-24 lg:py-32"
      aria-labelledby="faq-title"
    >
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <ScrollReveal className="mb-12 text-center">
          <p className="text-sm font-semibold tracking-widest text-gold uppercase">
            Questions fréquentes
          </p>
          <h2
            id="faq-title"
            className="font-display mt-3 text-3xl font-semibold text-navy md:text-4xl"
          >
            FAQ
          </h2>
        </ScrollReveal>

        <div className="space-y-3" role="list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <ScrollReveal key={faq.question} delay={index * 0.06}>
                <div
                  className="overflow-hidden rounded-xl bg-white shadow-sm"
                  role="listitem"
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="font-medium text-navy">{faq.question}</span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-gold transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        role="region"
                        aria-labelledby={`faq-question-${index}`}
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-navy/65">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
