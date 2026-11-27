import { useEffect, useState } from 'react'

/**
 * Index of the notebook tab whose section crosses a reading line near the top
 * of the viewport. One IntersectionObserver, no scroll listeners.
 * `groups[i]` lists the section ids that belong to tab i; -1 = none.
 */
export function useActiveSection(groups: string[][]) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const owner = new Map<Element, number>()
    groups.forEach((ids, tab) =>
      ids.forEach((id) => {
        const el = document.getElementById(id)
        if (el) owner.set(el, tab)
      }),
    )
    const visible = new Set<Element>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target)
          else visible.delete(entry.target)
        }
        // Several sections can touch the band at once: take the one that
        // appears first in the document.
        const first = [...visible].sort((a, b) =>
          a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
            ? -1
            : 1,
        )[0]
        setActive(first ? (owner.get(first) ?? -1) : -1)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    owner.forEach((_, el) => observer.observe(el))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return active
}
