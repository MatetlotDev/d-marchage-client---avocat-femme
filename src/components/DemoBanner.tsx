import { Info } from 'lucide-react'

export default function DemoBanner() {
  return (
    <div
      className="fixed top-0 right-0 left-0 z-[60] border-b border-amber-600/30 bg-amber-400 px-4 py-2.5 shadow-lg sm:py-3"
      role="note"
      aria-label="Avertissement — site de démonstration"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2.5">
        <Info
          size={16}
          className="shrink-0 text-navy"
          aria-hidden="true"
        />
        <p className="text-center text-xs leading-snug font-semibold text-navy sm:text-sm">
          Démonstration réalisée à titre d'exemple - non publiée et non affiliée au
          cabinet.
        </p>
      </div>
    </div>
  )
}
