import type { RefObject } from 'react'
import { NumberTile } from './NumberTile'

type Props = {
  stripRef: RefObject<HTMLDivElement | null>
  tileCount: number
  pageCount: number
  onSelectTile: (tile: number) => void
}

// The tiles must be the strip's direct children: useLoopCarousel reads them
// by index.
export function NumberStrip({ stripRef, tileCount, pageCount, onSelectTile }: Props) {
  return (
    <div
      ref={stripRef}
      className="no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain pt-4 pb-2"
    >
      {Array.from({ length: tileCount }, (_, i) => (
        <NumberTile key={i} number={(i % pageCount) + 1} onClick={() => onSelectTile(i)} />
      ))}
    </div>
  )
}
