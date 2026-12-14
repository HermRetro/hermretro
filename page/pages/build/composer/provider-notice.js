// `model.options` lists providers without calling a model: nothing is billed to find out.
import { Button, Codicon, host, jsx, jsxs } from '#sdk'
import { studioConnection } from '#core/routing.js'
import { AGENT, STUDIO_PROFILE, providerSettings } from '#core/ids.js'

export function noProviderReady(data) {
  return Boolean(data && Array.isArray(data.providers) && !data.providers.some(item => item?.authenticated && Array.isArray(item.models) && item.models.length))
}

export function ProviderNotice({ options }) {
  if (options.isPending || options.isError || (options.isFetching && !options.isFetchedAfterMount) || !noProviderReady(options.data)) {
    return null
  }

  return jsxs('div', {
    className: 'cs-b-provider',
    role: 'status',
    children: [
      jsx(Codicon, { name: 'warning', size: 14 }),
      jsxs('span', {
        className: 'cs-grow',
        children: [
          jsx('b', { children: `No model provider is signed in for the ${STUDIO_PROFILE} profile yet.` }),
          ` ${AGENT} needs one to answer. Your idea stays here until you send it.`,
          // Settings keep the last "Applies to" choice, whichever profile the app is on.
          ` In Settings \u203a Providers, check that \u201cApplies to\u201d is ${STUDIO_PROFILE}.`
        ]
      }),
      jsxs(Button, {
        onClick: () => host.navigate?.(providerSettings('accounts', undefined, studioConnection())),
        size: 'sm',
        variant: 'outline',
        children: [jsx(Codicon, { name: 'settings-gear', size: 14 }), 'Open provider settings']
      })
    ]
  })
}
