import { Navigation } from './navigation/Navigation'
import { Pages } from './pages/Pages'
import { PAGES } from './pages/pageData'
import { useLoopCarousel } from './useLoopCarousel'

export default function App() {
  const { stripRef, pageRefs, current, tileCount, go, scrollToTile } = useLoopCarousel(PAGES.length)

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-stone-100 text-stone-900">
      <Navigation
        stripRef={stripRef}
        tileCount={tileCount}
        pageCount={PAGES.length}
        current={current}
        onSelectTile={scrollToTile}
        onStep={go}
      />
      <Pages pageRefs={pageRefs} />
    </div>
  )
}
