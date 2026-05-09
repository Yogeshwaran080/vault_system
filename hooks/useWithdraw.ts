"use client";

import { useState } from "react";
import {
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";

import { VAULT_ABI } from "../abi/vault";
import { CONTRACTS } from "../lib/contracts";

export function useWithdraw() {
  const [errorMessage, setErrorMessage] = useState("");

  // Send transaction
  const {
    data: hash,
    writeContract,
    isPending,
    error,
  } = useWriteContract();

  // Wait for confirmation
  const {
    isLoading: isConfirming,
    isSuccess,
  } = useWaitForTransactionReceipt({
    hash,
  });

  // Withdraw function
  const withdraw = async (shares: bigint) => {
    try {
      setErrorMessage("");

      await writeContract({
        address: CONTRACTS.VAULT,
        abi: VAULT_ABI,
        functionName: "withdraw",
        args: [shares],
      });
    } catch (err: any) {
      console.log(err);

      if (
        err?.shortMessage?.includes(
          "not enough shares"
        )
      ) {
        setErrorMessage(
          "You do not have enough shares."
        );
      } else {
        setErrorMessage(
          "Withdraw transaction failed."
        );
      }
    }
  };

  return {
    withdraw,

    // tx hash
    hash,

    // states
    isPending,
    isConfirming,
    isSuccess,

    // errors
    error,
    errorMessage,
  };
}