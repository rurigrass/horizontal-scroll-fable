import type { Ref } from 'react'
import { Box } from './Box'
import type { PageDef } from './pageData'

type Props = {
  page: PageDef
  number: number
  ref: Ref<HTMLElement>
}

// One page: its own vertical scroller, positioned horizontally by
// useLoopCarousel through the ref.
export function Page({ page, number, ref }: Props) {
  return (
    <section
      ref={ref}
      aria-label={`Page ${number}: ${page.name}`}
      className="absolute inset-0 touch-pan-y overflow-y-auto px-4 pt-1 pb-8 will-change-transform sm:px-8"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-1.5 overflow-hidden rounded-3xl bg-white shadow-lg">
        <Box number={number} name={page.name} label="Top" className={`${page.top} ${page.text}`} />
        <Box number={number} name={page.name} label="Bottom" className={`${page.bottom} ${page.text}`} />
      </div>
    </section>
  )
}
