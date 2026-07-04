import { getJsonRpcFullnodeUrl } from "@mysten/sui/jsonRpc";
import { createNetworkConfig } from "@mysten/dapp-kit";

// dapp-kit needs to know which networks exist and how to reach them.
// Contract is deployed on testnet — that is the active default.
// devnet and mainnet entries are here for future flexibility.
// note: as of @mysten/sui 2.x this helper moved from "@mysten/sui/client"
// to "@mysten/sui/jsonRpc" and was renamed getJsonRpcFullnodeUrl.
export const { networkConfig, useNetworkVariable } = createNetworkConfig({
  devnet: { url: getJsonRpcFullnodeUrl("devnet") },
  testnet: { url: getJsonRpcFullnodeUrl("testnet") },
  mainnet: { url: getJsonRpcFullnodeUrl("mainnet") },
});
