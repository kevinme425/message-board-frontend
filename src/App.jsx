import { useCurrentAccount } from '@mysten/dapp-kit'
import { isDeployed } from './config/contract'
import Topbar from './components/Topbar'
import Hero from './components/Hero'
import MessageBoard from './components/MessageBoard'
import BlockBar from './components/BlockBar'
import DeployBanner from './components/DeployBanner'
import './App.css'

export default function App() {
  const account = useCurrentAccount()

  return (
    <div className="app">
      <Topbar />
      <Hero />

      {!isDeployed() ? (
        <DeployBanner />
      ) : !account ? (
        <div className="connect-prompt">
          connect your wallet to read and post on-chain
        </div>
      ) : (
        <MessageBoard />
      )}

      <BlockBar />
    </div>
  )
}
