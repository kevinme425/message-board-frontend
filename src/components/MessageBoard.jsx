import { useCurrentAccount } from '@mysten/dapp-kit'
import { useMessageEvents } from '../hooks/useMessageEvents'
import { useMessageCount } from '../hooks/useMessageCount'
import { useBoardState } from '../hooks/useBoardState'
import { ADMIN_ADDRESS } from '../config/contract'
import StatsRow from './StatsRow'
import ComposeBox from './ComposeBox'
import MessageFeed from './MessageFeed'
import AdminPanel from './AdminPanel'

export default function MessageBoard() {
  const account = useCurrentAccount()
  const { messages, refetch: refetchMessages } = useMessageEvents()
  const { count } = useMessageCount()
  const { isPaused, refetch: refetchState } = useBoardState()

  const isAdmin = account?.address?.toLowerCase() === ADMIN_ADDRESS.toLowerCase()

  const handleAction = () => {
    refetchState()
    refetchMessages()
  }

  return (
    <>
      {isAdmin && (
        <AdminPanel isPaused={isPaused} onAction={handleAction} />
      )}
      <StatsRow messageCount={count} />
      {isPaused && !isAdmin && (
        <div className="board-paused-notice">
          this board is currently paused by the admin.
        </div>
      )}
      <ComposeBox onPosted={handleAction} disabled={isPaused} />
      <MessageFeed messages={messages} currentAddress={account?.address} />
    </>
  )
}
