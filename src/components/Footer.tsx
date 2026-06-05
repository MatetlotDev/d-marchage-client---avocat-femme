export default function Footer() {
  return (
    <footer className="border-t border-navy/5 bg-light py-16" role="contentinfo">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-semibold text-navy">
              Maître Christelle Lamsoul
            </p>
            <p className="mt-3 text-sm leading-relaxed text-navy/60">
              Avocate au Barreau de Dinant
              <br />
              Médiatrice familiale agréée
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest text-navy/50 uppercase">
              Coordonnées
            </p>
            <address className="mt-4 space-y-2 text-sm not-italic text-navy/70">
              <p>Rue des Sacrements 1</p>
              <p>5372 Méan (Havelange)</p>
              <p>
                <a
                  href="tel:+3286321364"
                  className="transition-colors hover:text-gold"
                >
                  086 32 13 64
                </a>
              </p>
              <p>
                <a
                  href="tel:+32477837506"
                  className="transition-colors hover:text-gold"
                >
                  0477 83 75 06
                </a>
              </p>
              <p>
                <a
                  href="mailto:christellelamsoul@skynet.be"
                  className="transition-colors hover:text-gold"
                >
                  christellelamsoul@skynet.be
                </a>
              </p>
            </address>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest text-navy/50 uppercase">
              Informations légales
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-navy/70 transition-colors hover:text-gold"
                >
                  Mentions légales
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-navy/70 transition-colors hover:text-gold"
                >
                  Politique de confidentialité
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-navy/5 pt-8 text-center">
          <p className="text-xs text-navy/45">
            &copy; {new Date().getFullYear()} Maître Christelle Lamsoul. Tous
            droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
