export type PageDef = {
  name: string
  /** Tailwind background and text classes for each box. */
  top: string
  bottom: string
}

// Class names are written out in full so Tailwind can find them.
export const PAGES: PageDef[] = [
  { name: 'Rose', top: 'bg-rose-500 text-white', bottom: 'bg-rose-800 text-white' },
  { name: 'Amber', top: 'bg-amber-400 text-amber-950', bottom: 'bg-amber-700 text-white' },
  { name: 'Emerald', top: 'bg-emerald-500 text-white', bottom: 'bg-emerald-800 text-white' },
  { name: 'Sky', top: 'bg-sky-500 text-white', bottom: 'bg-sky-800 text-white' },
  { name: 'Violet', top: 'bg-violet-500 text-white', bottom: 'bg-violet-800 text-white' },
  { name: 'Fuchsia', top: 'bg-fuchsia-500 text-white', bottom: 'bg-fuchsia-800 text-white' },
  { name: 'Lime', top: 'bg-lime-400 text-lime-950', bottom: 'bg-lime-700 text-white' },
  { name: 'Cyan', top: 'bg-cyan-500 text-white', bottom: 'bg-cyan-800 text-white' },
  { name: 'Orange', top: 'bg-orange-500 text-white', bottom: 'bg-orange-800 text-white' },
]
