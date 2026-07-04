import { useSuiClientQuery } from '@mysten/dapp-kit'
import { BOARD_ID } from '../config/contract'

// Reads message_count directly from the shared MessageBoard object on-chain.
// This is a view — no wallet signature needed, just a read call to the RPC.
export function useMessageCount() {
  const { data } = useSuiClientQuery(
    'getObject',
    {
      id: BOARD_ID,
      options: { showContent: true },
    },
    { enabled: !!BOARD_ID }
  )

  const count =
    data?.data?.content?.fields?.message_count
      ? Number(data.data.content.fields.message_count)
      : 0

  return { count }
}
