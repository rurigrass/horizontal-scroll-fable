import type { RefObject } from 'react'
import { Page } from './Page'
import { PAGES } from './pageData'

type Props = {
  pageRefs: RefObject<(HTMLElement | null)[]>
}

export function Pages({ pageRefs }: Props) {
  return (
    <main className="relative flex-1 overflow-clip">
      {PAGES.map((page, i) => (
        <Page
          key={page.name}
          page={page}
          number={i + 1}
          ref={(el) => {
            pageRefs.current[i] = el
          }}
        />
      ))}
    </main>
  )
}
