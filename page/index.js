import { host, jsx, PALETTE_AREA, ROUTES_AREA, SIDEBAR_NAV_AREA } from './sdk.js'
import { startBackend } from './core/backend.js'
import { ID, LEGACY_ROUTE, ROUTE } from './core/ids.js'
import { startPages } from './app/registry.js'
import { SettingsPage } from './app/reset/settings-page.js'
import { StudioPage } from './app/studio-page.js'

export default {
  id: ID,
  name: 'hermretro',
  register(ctx) {
    startBackend(ctx)
    startPages(ctx)
    // A Hermes without settings pages has no registerSettingsPage.
    ctx.registerSettingsPage?.({ id: 'settings', title: 'hermretro', icon: 'game', render: () => jsx(SettingsPage, { ctx }) })
    const render = () => jsx(StudioPage, { ctx })
    ctx.registerMany([
      { id: 'page', area: ROUTES_AREA, data: { path: ROUTE }, render },
      // Desktop checks exact paths when restoring old bookmarks and docked pages.
      { id: 'legacy-page', area: ROUTES_AREA, data: { path: LEGACY_ROUTE }, render },
      {
        id: 'nav',
        area: SIDEBAR_NAV_AREA,
        order: 60,
        data: { codicon: 'game', label: 'HermRetro', path: ROUTE }
      },
      {
        id: 'open',
        area: PALETTE_AREA,
        data: {
          id: `${ID}.open`,
          label: 'hermretro: Open',
          keywords: ['chromatic', 'modretro', 'game boy', 'gbc', 'gb studio', 'rom', 'cartridge'],
          run: () => host.navigate(ROUTE)
        }
      }
    ])
    // Desktop can cache the chat view for a direct link before our routes register.
    // Change the pathname once to make it resolve the page. Keep the same history entry.
    const location = globalThis.window?.location
    if (location?.hash === '#' + ROUTE) location.replace('#' + LEGACY_ROUTE)
    else if (location?.hash === '#' + LEGACY_ROUTE) location.replace('#' + ROUTE)
  }
}
