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
      className="absolute inset-0 touch-pan-y overflow-x-hidden overflow-y-auto overscroll-y-contain px-4 pb-4 will-change-transform [container-type:size] sm:px-6 sm:pb-6"
    >
      <div className="space-y-3 overflow-hidden rounded-3xl bg-stone-200 shadow-xl">
        <Box number={number} name={page.name} label="Top" className={page.top} />
        <Box number={number} name={page.name} label="Bottom" className={page.bottom} />
      </div>
    </section>
  )
}
