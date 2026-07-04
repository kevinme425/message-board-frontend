import { PACKAGE_ID } from '../config/contract'

// Shows your actual deployment block number and a truncated package ID.
// This is proof — sitting quietly at the bottom of the page —
// that something real happened here.
const DEPLOY_BLOCK = '349181760'

export default function BlockBar() {
  const shortPkg = PACKAGE_ID
    ? `${PACKAGE_ID.slice(0, 6)}...${PACKAGE_ID.slice(-4)}`
    : 'not deployed'

  return (
    <div className="block-bar">
      <div className="block-left">
        <span className="block-label">deployed at</span>
        <span className="block-n">block {DEPLOY_BLOCK}</span>
      </div>
      <span className="block-right">sui testnet · package {shortPkg}</span>
    </div>
  )
}
