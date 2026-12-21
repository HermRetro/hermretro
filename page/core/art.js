import { useQuery } from '#sdk'
import { providerBrand } from '#shared/art/providers/index.js'
import { callStudio, describeRequestError } from './backend.js'
import { ID } from './ids.js'
import { RPC_PAGE_ART } from './rpc.js'

const PAGE_ART_QUERY = [`${ID}-session`, 'page-art']

export function retryMissingPageArt(queryClient) {
  return queryClient.invalidateQueries({
    queryKey: PAGE_ART_QUERY,
    exact: true,
    predicate: query => !query.state.data?.css && query.state.fetchStatus === 'idle'
  })
}

export function usePageArtState(enabled = false) {
  const { data, isPending, isError } = useQuery({
    queryKey: PAGE_ART_QUERY,
    queryFn: async () => {
      try {
        const answer = await callStudio(RPC_PAGE_ART, {}, 30_000)
        if (!answer?.ok) {
          throw new Error(answer?.error ?? 'page_art unavailable')
        }
        return answer
      } catch (error) {
        if (describeRequestError(error).notLoaded) {
          return { ok: false, missing: true }
        }
        throw error
      }
    },
    enabled,
    staleTime: query => (query.state.data?.css ? Infinity : 5_000),
    gcTime: Infinity,
    refetchOnMount: query => !query.state.data?.css && !query.state.data?.missing,
    refetchOnWindowFocus: false,
    refetchOnReconnect: query => !query.state.data?.css,
    retry: (count, error) => count < 2 && !describeRequestError(error).notLoaded
  })

  const art = data?.ok ? data : null
  const pending = enabled && Boolean(isPending) && !isError && !data
  const settled = Boolean(data) || Boolean(isError)

  return { art, pending, settled }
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
