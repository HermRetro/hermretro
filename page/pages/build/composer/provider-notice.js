// `model.options` lists providers without calling a model: nothing is billed to find out.
import { Button, Codicon, jsx, jsxs } from '#sdk'
import { connectProvider, signedInProviders } from '#areas/models/index.js'
import { AGENT, STUDIO_PROFILE } from '#core/ids.js'

export function noProviderReady(data) {
  return Boolean(data && Array.isArray(data.providers) && !signedInProviders(data).length)
}

export function ProviderNotice({ options }) {
  if (options.isPending || options.isError || (options.isFetching && !options.isFetchedAfterMount) || !noProviderReady(options.data)) {
    return null
  }

  const connected = options.data.providers.some(item => item?.authenticated)
  return jsxs('div', {
    className: 'cs-b-provider',
    role: 'status',
    children: [
      jsx(Codicon, { name: 'warning', size: 14 }),
      jsxs('span', {
        className: 'cs-grow',
        children: connected ? jsx('b', { children: 'Connected · No models available' }) : [
          jsx('b', { children: `No model provider is signed in for the ${STUDIO_PROFILE} profile yet.` }),
          ` ${AGENT} needs one to answer. Your idea stays here until you send it.`,
          // Settings keep the last "Applies to" choice, whichever profile the app is on.
          ` In Settings \u203a Providers, check that \u201cApplies to\u201d is ${STUDIO_PROFILE}.`
        ]
      }),
      jsxs(Button, {
        onClick: connectProvider(),
        size: 'sm',
        variant: 'outline',
        children: [jsx(Codicon, { name: 'settings-gear', size: 14 }), 'Open provider settings']
      })
    ]
  })
}
