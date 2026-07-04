import { ConnectButton } from '@mysten/dapp-kit'

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="logo">
        <div className="logo-sq"><div className="logo-sq-inner" /></div>
        <span className="logo-text">msgboard</span>
      </div>
      <div className="topbar-right">
        <div className="net-badge">
          <div className="net-dot" />
          <span className="net-txt">testnet</span>
        </div>
        <ConnectButton />
      </div>
    </div>
  )
}
