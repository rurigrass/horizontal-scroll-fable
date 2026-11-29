type Props = {
  number: number
  name: string
  label: 'Top' | 'Bottom'
  /** Tailwind background and text classes. */
  className: string
}

// Each box is as tall as the page's scroll area (a size container), less the
// gap, so one box fills the screen and the next one peeks in below it.
export function Box({ number, name, label, className }: Props) {
  return (
    <div
      className={`flex h-[calc(100cqh-var(--spacing)*3)] shrink-0 flex-col items-center justify-center ${className}`}
    >
      <span className="text-7xl font-semibold tracking-tight tabular-nums sm:text-8xl">{number}</span>
      <span className="mt-2 text-lg font-medium tracking-wide uppercase opacity-80">{name}</span>
      <span className="mt-1 text-sm font-semibold tracking-[0.2em] uppercase opacity-70">{label}</span>
    </div>
  )
}
