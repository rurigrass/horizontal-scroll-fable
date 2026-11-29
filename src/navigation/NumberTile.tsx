type Props = {
  number: number
  onClick: () => void
}

// The selected state (aria-current) is set by useLoopCarousel straight on the
// DOM, so it stays in the same frame as the scroll position.
export function NumberTile({ number, onClick }: Props) {
  return (
    <div className="w-16 shrink-0 snap-center px-1">
      <button
        type="button"
        tabIndex={-1}
        aria-label={`Go to page ${number}`}
        onClick={onClick}
        className="grid aspect-square w-full cursor-pointer place-items-center rounded-xl border border-stone-300 bg-white/70 text-sm font-medium text-stone-800 aria-[current=true]:border-stone-800 aria-[current=true]:bg-white"
      >
        {number}
      </button>
    </div>
  )
}
