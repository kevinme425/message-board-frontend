import { usePauseBoard, useUnpauseBoard } from '../hooks/usePauseBoard'

// Only rendered when the connected wallet matches ADMIN_ADDRESS.
// Regular users never see this — it is invisible to everyone except you.
export default function AdminPanel({ isPaused, onAction }) {
  const { pauseBoard, isPending: pausing } = usePauseBoard()
  const { unpauseBoard, isPending: unpausing } = useUnpauseBoard()

  const handlePause = () => {
    pauseBoard({ onSuccess: () => onAction?.() })
  }

  const handleUnpause = () => {
    unpauseBoard({ onSuccess: () => onAction?.() })
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <div className="admin-badge">admin</div>
        <span className="admin-status">
          board is currently
          <span className={isPaused ? 'status-paused' : 'status-live'}>
            {isPaused ? ' paused' : ' live'}
          </span>
        </span>
      </div>
      <div className="admin-actions">
        {isPaused ? (
          <button
            className="admin-btn admin-btn-unpause"
            onClick={handleUnpause}
            disabled={unpausing}
          >
            {unpausing ? 'unpausing...' : 'unpause board'}
          </button>
        ) : (
          <button
            className="admin-btn admin-btn-pause"
            onClick={handlePause}
            disabled={pausing}
          >
            {pausing ? 'pausing...' : 'pause board'}
          </button>
        )}
      </div>
    </div>
  )
}
