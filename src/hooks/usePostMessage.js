import { Transaction } from "@mysten/sui/transactions";
import { useSignAndExecuteTransaction, useSuiClient } from "@mysten/dapp-kit";
import { PACKAGE_ID, BOARD_ID, CLOCK_ID } from "../config/contract";

// This hook maps 1:1 onto post_message() in your Move contract:
//
//   public entry fun post_message(
//       board: &mut MessageBoard,
//       content: vector<u8>,
//       clock: &Clock,
//       ctx: &mut TxContext
//   )
//
// board  -> tx.object(BOARD_ID)        the shared MessageBoard object
// content -> tx.pure.vector('u8', ...) raw bytes, same conversion the contract expects
// clock  -> tx.object(CLOCK_ID)        always 0x6, the system Clock object
// ctx    -> handled automatically by the wallet signing the transaction

export function usePostMessage() {
  const { mutate: signAndExecute, isPending } = useSignAndExecuteTransaction();
  const suiClient = useSuiClient();

  const postMessage = (content, { onSuccess, onError } = {}) => {
    if (!PACKAGE_ID || !BOARD_ID) {
      console.error("contract not deployed — fill in PACKAGE_ID and BOARD_ID first");
      return;
    }

    const tx = new Transaction();
    const contentBytes = new TextEncoder().encode(content);

    tx.moveCall({
      target: `${PACKAGE_ID}::message_board::post_message`,
      arguments: [
        tx.object(BOARD_ID),
        tx.pure.vector("u8", Array.from(contentBytes)),
        tx.object(CLOCK_ID),
      ],
    });

    signAndExecute(
      { transaction: tx },
      {
        onSuccess: async (result) => {
          await suiClient.waitForTransaction({ digest: result.digest });
          onSuccess?.(result);
        },
        onError,
      }
    );
  };

  return { postMessage, isPending };
}
