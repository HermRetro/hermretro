import { memo, useLayoutEffect, useState } from '#sdk'
import { useOnScreen } from '#shared/ui/on-screen.js'
import { GameCard } from './game-card.js'
import { focusAfterMount } from './shelf-navigation.js'

// Keep a tab stop and the measured grid space when a cartridge leaves the preload area.
export const ShelfCard = memo(function ShelfCard({ deferred, ...props }) {
  const [ref, near] = useOnScreen(deferred, true)
  const [focused, setFocused] = useState(false)
  const active = !deferred || near || focused

  useLayoutEffect(() => {
    const node = ref.current
    if (!active || !node) return
    if (node === document.activeElement) focusAfterMount(node)
    if (!deferred || typeof ResizeObserver !== 'function') return
    // The caption can grow when badges wrap. Reserve its actual height for the placeholder.
    const observer = new ResizeObserver(([entry]) => {
      if (entry?.contentRect?.height) node.style.setProperty('--cs-caption-height', entry.contentRect.height + 'px')
    })
    observer.observe(node.querySelector('.info'))
    return () => observer.disconnect()
  }, [active, deferred])

  const game = props.game
  return <article className="cs-gcard" data-shelf-id={game.id} ref={ref} tabIndex={active ? -1 : 0}
    onFocus={() => setFocused(true)}
    onBlur={() => setFocused(false)}>
    {active ? <GameCard {...props} /> : <>
      <div className="cs-cart-space" />
      <div className="cs-card-space"><h3>{game.displayTitle || game.title}</h3></div>
      <div className="cs-action-space" data-secondary={game.section !== 'downloaded' || undefined} />
    </>}
  </article>
})
