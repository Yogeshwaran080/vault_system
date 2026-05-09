"use client";

import { useState } from "react";
import {
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";

import { VAULT_ABI } from "../abi/vault";
import { CONTRACTS } from "../lib/contracts";

export function useDeposit() {
  const [errorMessage, setErrorMessage] =
    useState("");

  // =====================================
  // WRITE CONTRACT
  // =====================================

  const {
    data: hash,
    writeContractAsync,
    isPending,
    error,
  } = useWriteContract();

  // =====================================
  // WAIT FOR TX CONFIRMATION
  // =====================================

  const {
    isLoading: isConfirming,
    isSuccess,
  } = useWaitForTransactionReceipt({
    hash,
  });

  // =====================================
  // DEPOSIT FUNCTION
  // User enters: 500
  // Contract receives: 500
  // NO CONVERSION
  // =====================================

  const deposit = async (
    amount: string | number
  ) => {
    try {
      setErrorMessage("");

      await writeContractAsync({
        address: CONTRACTS.VAULT,
        abi: VAULT_ABI,
        functionName: "deposit",
        args: [BigInt(amount)],
      });
    } catch (err: any) {
      console.log(err);

      // =====================================
      // ERROR HANDLING
      // =====================================

      if (
        err?.shortMessage?.includes(
          "ERC20InsufficientAllowance"
        )
      ) {
        setErrorMessage(
          "Vault not approved to spend token."
        );
      } else if (
        err?.shortMessage?.includes(
          "ERC20InsufficientBalance"
        )
      ) {
        setErrorMessage(
          "Insufficient token balance."
        );
      } else if (
        err?.shortMessage?.includes(
          "User rejected"
        )
      ) {
        setErrorMessage(
          "Transaction rejected."
        );
      } else {
        setErrorMessage(
          "Deposit failed."
        );
      }
    }
  };

  return {
    deposit,

    hash,

    isPending,
    isConfirming,
    isSuccess,

    error,
    errorMessage,
  };
}