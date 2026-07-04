// Dot colours cycle through four values — one per message, repeating.
// They encode nothing except "these are different humans."
// The tx digest fragment is the chain's fingerprint on each message.

const DOT_COLORS = ['#C8FF57', '#3B8BFF', '#9B6FFF', '#FF4C3B']

function shortAddr(addr) {
  if (!addr) return '0x???'
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`
}

function shortTx(digest) {
  if (!digest) return ''
  return `${digest.slice(0, 5)}...${digest.slice(-3)}`
}

function timeAgo(ts) {
  if (!ts) return ''
  const diff = Date.now() - Number(ts)
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

export default function MessageFeed({ messages = [], currentAddress }) {
  if (messages.length === 0) {
    return (
      <div className="feed-empty">
        <p>nothing here yet — be the first to write something permanent.</p>
      </div>
    )
  }

  return (
    <>
      <div className="feed-head">
        <span className="feed-title">recent messages</span>
        <span className="feed-count">showing {messages.length}</span>
      </div>
      <div className="msg-list">
        {messages.map((msg, i) => {
          const isYou = currentAddress &&
            msg.author?.toLowerCase() === currentAddress.toLowerCase()
          return (
            <div
              className="msg-item"
              key={msg.txDigest || i}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="msg-top">
                <div className="msg-left">
                  <div
                    className="msg-dot"
                    style={{ background: DOT_COLORS[i % DOT_COLORS.length] }}
                  />
                  <span className="msg-addr">{shortAddr(msg.author)}</span>
                  {isYou && <span className="msg-you-badge">you</span>}
                </div>
                <div className="msg-right">
                  <span className="msg-time">{timeAgo(msg.timestamp)}</span>
                  <span className="msg-tx">{shortTx(msg.txDigest)}</span>
                </div>
              </div>
              <p className="msg-body">{msg.content}</p>
            </div>
          )
        })}
      </div>
    </>
  )
}
