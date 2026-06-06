import { useMutation } from '@tanstack/react-query'
import { getQuotes } from '@/lib/api/shipping'
import type { QuoteRequest } from '@/types'

// Quotes are fetched on demand (user submits the rate comparison form),
// so mutation is the right primitive — not useQuery with enabled:false.
export function useQuotes() {
  return useMutation({
    mutationFn: (request: QuoteRequest) => getQuotes(request),
  })
}
