import type { RefObject } from 'react'
import { NumberStrip } from './NumberStrip'
import { PageControls } from './PageControls'

type Props = {
  stripRef: RefObject<HTMLDivElement | null>
  tileCount: number
  pageCount: number
  current: number
  onSelectTile: (tile: number) => void
  onStep: (delta: number) => void
}

export function Navigation({ stripRef, tileCount, pageCount, current, onSelectTile, onStep }: Props) {
  return (
    <nav className="relative z-10 shrink-0" aria-label="Pages">
      <NumberStrip stripRef={stripRef} tileCount={tileCount} pageCount={pageCount} onSelectTile={onSelectTile} />
      <PageControls pageNumber={current + 1} onPrevious={() => onStep(-1)} onNext={() => onStep(1)} />
    </nav>
  )
}
