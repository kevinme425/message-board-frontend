// Stats pulled from real on-chain data once wired to useMessageEvents.
// message_count comes from the Board object, wallets derived from unique authors.
// For now shows placeholders — replace with live queries after deploy.

export default function StatsRow({ messageCount = 0 }) {
  return (
    <div className="stats-row">
      <div className="stat">
        <div className="stat-n">{messageCount.toLocaleString()}</div>
        <div className="stat-l">messages posted</div>
      </div>
      <div className="stat">
        <div className="stat-n">on-chain</div>
        <div className="stat-l">permanent record</div>
      </div>
      <div className="stat">
        <div className="stat-n accent">∞</div>
        <div className="stat-l">years it stays</div>
      </div>
    </div>
  )
}
