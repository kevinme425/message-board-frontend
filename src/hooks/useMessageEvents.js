import { useSuiClientQuery } from "@mysten/dapp-kit";
import { PACKAGE_ID } from "../config/contract";

// This maps onto reading MessagePostedEvent off-chain:
//
//   public struct MessagePostedEvent has copy, drop {
//       author: address,
//       content: String,
//       timestamp: u64,
//   }
//
// We query by MoveEventType — every post_message() call emits one of these,
// and the chain's event log is the permanent record. This is read-only,
// no wallet signature needed, which is why it's a query not a mutation.

export function useMessageEvents() {
  const { data, isLoading, error, refetch } = useSuiClientQuery(
    "queryEvents",
    {
      query: {
        MoveEventType: `${PACKAGE_ID}::message_board::MessagePostedEvent`,
      },
      limit: 50,
      order: "descending",
    },
    {
      enabled: !!PACKAGE_ID, // don't query until we actually have a package to query
    }
  );

  const messages =
    data?.data.map((event) => ({
      author: event.parsedJson?.author,
      content: event.parsedJson?.content,
      timestamp: event.parsedJson?.timestamp,
      txDigest: event.id.txDigest,
    })) ?? [];

  return { messages, isLoading, error, refetch };
}
