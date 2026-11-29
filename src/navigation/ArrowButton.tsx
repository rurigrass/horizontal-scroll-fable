type Props = {
  label: string
  onClick: () => void
  /** SVG path for the chevron. */
  d: string
}

export function ArrowButton({ label, onClick, d }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-10 cursor-pointer items-center justify-center rounded-full text-stone-600 hover:bg-stone-200 hover:text-stone-900 active:bg-stone-300"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
      </svg>
    </button>
  )
}
