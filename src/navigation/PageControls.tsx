import { ArrowButton } from './ArrowButton'

type Props = {
  pageNumber: number
  onPrevious: () => void
  onNext: () => void
}

export function PageControls({ pageNumber, onPrevious, onNext }: Props) {
  return (
    <div className="grid grid-cols-[auto_1fr_auto] items-center px-4 pb-3">
      <ArrowButton label="Previous page" onClick={onPrevious} d="M15 6l-6 6 6 6" />
      <h1 aria-live="polite" className="text-center text-sm font-medium tracking-wide text-stone-800 tabular-nums">
        Page {pageNumber}
      </h1>
      <ArrowButton label="Next page" onClick={onNext} d="M9 6l6 6-6 6" />
    </div>
  )
}
