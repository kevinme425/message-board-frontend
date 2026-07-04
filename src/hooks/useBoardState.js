import { useSuiClientQuery } from '@mysten/dapp-kit'
import { BOARD_ID } from '../config/contract'

// Reads both message_count and paused from the shared MessageBoard object.
// Refreshes automatically via React Query's cache invalidation.
export function useBoardState() {
  const { data, refetch } = useSuiClientQuery(
    'getObject',
    {
      id: BOARD_ID,
      options: { showContent: true },
    },
    { enabled: !!BOARD_ID }
  )

  const fields = data?.data?.content?.fields
  const isPaused = fields?.paused === true
  const count = fields?.message_count ? Number(fields.message_count) : 0

  return { isPaused, count, refetch }
}
