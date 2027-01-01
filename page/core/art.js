import { useQuery } from '#sdk'
import { providerBrand } from '#shared/art/providers/index.js'
import { callStudio, describeRequestError } from './backend.js'
import { readWithin } from './deadline.js'
import { ID } from './ids.js'
import { RPC_PAGE_ART } from './rpc.js'

const PAGE_ART_QUERY = [`${ID}-session`, 'page-art']

export function retryMissingPageArt(queryClient) {
  return queryClient.invalidateQueries({
    queryKey: PAGE_ART_QUERY,
    predicate: query => !query.state.data?.ok && query.state.fetchStatus === 'idle'
  })
}

function usePart(part, enabled) {
  const styles = part === 'styles'
  const timeout = styles ? 2_000 : 30_000
  return useQuery({
    queryKey: styles ? PAGE_ART_QUERY : [...PAGE_ART_QUERY, part],
    queryFn: async () => {
      try {
        const answer = await readWithin(callStudio(RPC_PAGE_ART, { part }, timeout), timeout, 'Page request timed out.')
        if (!answer?.ok || (styles && !answer.css)) throw new Error(answer?.error ?? 'page_art unavailable')
        return answer
      } catch (error) {
        if (describeRequestError(error).notLoaded) return { ok: false, missing: true }
        throw error
      }
    },
    enabled,
    staleTime: query => (query.state.data?.ok ? Infinity : 5_000),
    gcTime: Infinity,
    refetchOnMount: query => !query.state.data?.ok && !query.state.data?.missing,
    refetchOnWindowFocus: false,
    refetchOnReconnect: query => !query.state.data?.ok,
    retry: 2
  })
}

export function usePageArtState(enabled = false) {
  // Older gateways supply everything in the first reply. Only the stylesheet
  // participates in first paint, even if every image request fails.
  const { data, isPending, isError, failureCount } = usePart('styles', enabled)
  const images = usePart('images', enabled && Boolean(data?.ok && !data.cart))
  const art = data?.cart ? data : images.data?.ok ? images.data : null
  const pending = enabled && Boolean(isPending) && !failureCount && !isError && !data
  return { art, pending, settled: Boolean(data || failureCount || isError) }
}

export function usePageStyles() {
  return usePart('styles', false).data?.css
}

export function usePageArt() {
  return usePageArtState().art
}

export function useProviderLogo(slug) {
  const logos = usePageArt()?.logos
  const brand = providerBrand(slug)
  const light = logos?.[brand?.light]
  const dark = logos?.[brand?.dark]

  return light && dark ? { ...brand, light, dark } : null
}
