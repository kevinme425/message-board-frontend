import { Transaction } from "@mysten/sui/transactions";
import { useSignAndExecuteTransaction, useSuiClient } from "@mysten/dapp-kit";
import { PACKAGE_ID, BOARD_ID, CLOCK_ID } from "../config/contract";

// AdminCap object ID — the one that landed in your wallet at deployment
const ADMIN_CAP_ID = "0xa45b04fa2a165077a465f5c419416b9f2f103d6a82b9b8ea42523fe87f684181";

// Maps onto pause_board() in your Move contract:
//   public entry fun pause_board(_cap: &AdminCap, board: &mut MessageBoard, clock: &Clock)
export function usePauseBoard() {
  const { mutate: signAndExecute, isPending } = useSignAndExecuteTransaction();
  const suiClient = useSuiClient();

  const pauseBoard = ({ onSuccess, onError } = {}) => {
    const tx = new Transaction();
    tx.moveCall({
      target: `${PACKAGE_ID}::message_board::pause_board`,
      arguments: [
        tx.object(ADMIN_CAP_ID),
        tx.object(BOARD_ID),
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

  return { pauseBoard, isPending };
}

// Maps onto unpause_board() in your Move contract:
//   public entry fun unpause_board(_cap: &AdminCap, board: &mut MessageBoard)
export function useUnpauseBoard() {
  const { mutate: signAndExecute, isPending } = useSignAndExecuteTransaction();
  const suiClient = useSuiClient();

  const unpauseBoard = ({ onSuccess, onError } = {}) => {
    const tx = new Transaction();
    tx.moveCall({
      target: `${PACKAGE_ID}::message_board::unpause_board`,
      arguments: [
        tx.object(ADMIN_CAP_ID),
        tx.object(BOARD_ID),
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

  return { unpauseBoard, isPending };
}
