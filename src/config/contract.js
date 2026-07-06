// ═══════════════════════════════════════════════
//  CONTRACT CONFIG — your live testnet deployment
// ═══════════════════════════════════════════════

export const PACKAGE_ID =
  "0x3f8600d01e456bc99593bdf4e784c9d4f98069b489ac6c221818c6a8fcb8d068"

export const BOARD_ID =
  "0xef3211981494844b2617ca87fe2a9cc85394afad8b2181a29a337e4972301676"

export const CLOCK_ID = "0x6"

// your wallet address — admin panel only shows when this wallet is connected
export const ADMIN_ADDRESS = "0x70cf25956179a788dfaf3cb4b3009063bae04f9d773fafe64b74733458c877c5"

export const NETWORK = "testnet"

export const MODULE_TARGET = `${PACKAGE_ID}::message_board`

export const isDeployed = () => PACKAGE_ID !== "" && BOARD_ID !== ""
