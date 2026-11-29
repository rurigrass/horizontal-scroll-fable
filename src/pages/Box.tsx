type Props = {
  number: number
  name: string
  label: 'Top' | 'Bottom'
  /** Tailwind background and text classes. */
  className: string
}

export function Box({ number, name, label, className }: Props) {
  return (
    <div className={`flex min-h-[75dvh] flex-col items-center justify-center gap-2 ${className}`}>
      <span className="text-8xl font-bold tabular-nums sm:text-9xl">{number}</span>
      <span className="text-2xl font-semibold">{name}</span>
      <span className="text-sm font-medium tracking-widest uppercase opacity-70">{label}</span>
    </div>
  )
}
