import { ArrowButton } from './ArrowButton'

type Props = {
  pageNumber: number
  onPrevious: () => void
  onNext: () => void
}

export function PageControls({ pageNumber, onPrevious, onNext }: Props) {
  return (
    <div className="flex items-center justify-center gap-4 pb-3">
      <ArrowButton label="Previous page" onClick={onPrevious} d="M15 6l-6 6 6 6" />
      <h1 className="w-28 text-center text-xl font-semibold tabular-nums">Page {pageNumber}</h1>
      <ArrowButton label="Next page" onClick={onNext} d="M9 6l6 6-6 6" />
    </div>
  )
}
