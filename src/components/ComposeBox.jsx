import { useState } from 'react'
import { useCurrentAccount } from '@mysten/dapp-kit'
import { usePostMessage } from '../hooks/usePostMessage'

const MAX = 600

function shortAddr(addr) {
  if (!addr) return ''
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`
}

function initials(addr) {
  if (!addr) return '?'
  return addr.slice(2, 4).toUpperCase()
}

export default function ComposeBox({ onPosted, disabled = false }) {
  const account = useCurrentAccount()
  const [content, setContent] = useState('')
  const { postMessage, isPending } = usePostMessage()

  const remaining = MAX - content.length
  const canPost = content.trim().length > 0 && !isPending && !disabled

  const handlePost = () => {
    if (!canPost) return
    postMessage(content.trim(), {
      onSuccess: () => {
        setContent('')
        onPosted?.()
      }
    })
  }

  return (
    <div className="compose">
      <div className="compose-header">
        <div className="compose-avatar">{initials(account?.address)}</div>
        <div>
          <div className="compose-who">you</div>
          <div className="compose-addr">{shortAddr(account?.address)}</div>
        </div>
      </div>
      <div className="compose-body">
        <textarea
          className="compose-input"
          placeholder="what do you want to say permanently?"
          value={content}
          maxLength={MAX}
          onChange={e => setContent(e.target.value)}
        />
      </div>
      <div className="compose-foot">
        <div className="compose-hints">
          <span className="hint-chip"
            style={{ color: remaining < 50 ? 'var(--accent)' : undefined }}>
            {remaining} left
          </span>
          <span className="hint-chip">~0.002 SUI</span>
        </div>
        <button className="send-btn" onClick={handlePost} disabled={!canPost}>
          {isPending ? 'posting...' : 'post forever'}
        </button>
      </div>
    </div>
  )
}
