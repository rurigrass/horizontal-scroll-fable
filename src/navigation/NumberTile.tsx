type Props = {
  number: number
  onClick: () => void
}

// The selected state (aria-current) is set by useLoopCarousel straight on the
// DOM, so it stays in the same frame as the scroll position.
export function NumberTile({ number, onClick }: Props) {
  return (
    <div className="shrink-0 snap-center px-1.5">
      <button
        type="button"
        tabIndex={-1}
        aria-label={`Go to page ${number}`}
        onClick={onClick}
        className="flex size-14 cursor-pointer items-center justify-center rounded-xl border-2 border-stone-300 text-lg font-semibold text-stone-500 aria-[current=true]:border-stone-800 aria-[current=true]:text-stone-900"
      >
        {number}
      </button>
    </div>
  )
}
