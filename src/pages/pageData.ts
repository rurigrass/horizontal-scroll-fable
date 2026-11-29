export type PageDef = {
  name: string
  top: string
  bottom: string
  text: string
}

// Class names are written out in full so Tailwind can find them.
export const PAGES: PageDef[] = [
  { name: 'Rose', top: 'bg-rose-200', bottom: 'bg-rose-400', text: 'text-rose-950' },
  { name: 'Amber', top: 'bg-amber-200', bottom: 'bg-amber-400', text: 'text-amber-950' },
  { name: 'Emerald', top: 'bg-emerald-200', bottom: 'bg-emerald-400', text: 'text-emerald-950' },
  { name: 'Sky', top: 'bg-sky-200', bottom: 'bg-sky-400', text: 'text-sky-950' },
  { name: 'Violet', top: 'bg-violet-200', bottom: 'bg-violet-400', text: 'text-violet-950' },
  { name: 'Fuchsia', top: 'bg-fuchsia-200', bottom: 'bg-fuchsia-400', text: 'text-fuchsia-950' },
  { name: 'Lime', top: 'bg-lime-200', bottom: 'bg-lime-400', text: 'text-lime-950' },
  { name: 'Cyan', top: 'bg-cyan-200', bottom: 'bg-cyan-400', text: 'text-cyan-950' },
  { name: 'Orange', top: 'bg-orange-200', bottom: 'bg-orange-400', text: 'text-orange-950' },
]
