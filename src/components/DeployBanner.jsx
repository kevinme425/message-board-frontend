export default function DeployBanner() {
  return (
    <div className="deploy-banner">
      <h3>contract not deployed yet</h3>
      <p>
        run <code>sui move build</code> then <code>sui client publish --gas-budget 100000000</code>.
        paste the Package ID and MessageBoard object ID into{' '}
        <code>src/config/contract.js</code> and this banner disappears.
      </p>
    </div>
  )
}
