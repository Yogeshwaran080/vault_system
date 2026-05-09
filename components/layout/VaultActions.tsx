"use client";

import { useEffect, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Wallet,
  X,
  ExternalLink,
} from "lucide-react";

import { useAccount } from "wagmi";

import { useDeposit } from "@/hooks/useDeposit";
import { useWithdraw } from "@/hooks/useWithdraw";
import { useVault } from "@/hooks/useVault";

export default function VaultActions() {
  const { address } = useAccount();

  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");

  // ==================================================
  // TX UI STATE
  // ==================================================

  const [txState, setTxState] = useState<
    "idle" | "loading" | "success"
  >("idle");

  const [txType, setTxType] = useState<
    "deposit" | "withdraw" | null
  >(null);

  const [txHash, setTxHash] = useState("");

  // ==================================================
  // HOOKS
  // ==================================================

  const {
    deposit,
    hash: depositHash,
    isPending: depositPending,
    isConfirming: depositConfirming,
    isSuccess: depositSuccess,
    errorMessage: depositError,
  } = useDeposit();

  const {
    withdraw,
    hash: withdrawHash,
    isPending: withdrawPending,
    isConfirming: withdrawConfirming,
    isSuccess: withdrawSuccess,
    errorMessage: withdrawError,
  } = useWithdraw();

  const { totalAssets, totalSupply } = useVault();

  // ==================================================
  // HANDLE DEPOSIT
  // ==================================================

  const handleDeposit = async () => {
    if (!depositAmount) return;

    try {
      setTxType("deposit");

      await deposit(depositAmount);
    } catch (err) {
      console.log(err);
    }
  };

  // ==================================================
  // HANDLE WITHDRAW
  // ==================================================

  const handleWithdraw = async () => {
    if (!withdrawAmount) return;

    try {
      setTxType("withdraw");

      await withdraw(withdrawAmount);
    } catch (err) {
      console.log(err);
    }
  };

  // ==================================================
  // SHOW LOADING
  // ==================================================

  useEffect(() => {
    if (
      depositPending ||
      depositConfirming ||
      withdrawPending ||
      withdrawConfirming
    ) {
      setTxState("loading");
    }
  }, [
    depositPending,
    depositConfirming,
    withdrawPending,
    withdrawConfirming,
  ]);

  // ==================================================
  // SHOW SUCCESS RECEIPT
  // ==================================================

  useEffect(() => {
    if (depositSuccess) {
      setTxHash((depositHash as string) || "");
      setTxState("success");

      // refresh data after tx
      setTimeout(() => {
        window.location.reload();
      }, 1200);
    }

    if (withdrawSuccess) {
      setTxHash((withdrawHash as string) || "");
      setTxState("success");

      setTimeout(() => {
        window.location.reload();
      }, 1200);
    }
  }, [
    depositSuccess,
    withdrawSuccess,
    depositHash,
    withdrawHash,
  ]);

  // ==================================================
  // FORMATTERS
  // ==================================================

  const formattedTVL = totalAssets
    ? `$${Number(totalAssets).toLocaleString()}`
    : "$0";

  const formattedSupply = totalSupply
    ? Number(totalSupply).toLocaleString()
    : "0";

  return (
    <>
      {/* ==================================================
          FULLSCREEN TRANSACTION OVERLAY
      ================================================== */}

      {txState !== "idle" && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f172a]/40 backdrop-blur-xl px-4">

          {/* ==================================================
              LOADING STATE
          ================================================== */}

          {txState === "loading" && (
            <div className="w-full max-w-sm rounded-3xl border border-white/20 bg-white/10 backdrop-blur-2xl shadow-2xl p-7">

              <div className="flex flex-col items-center">

                {/* SPINNER */}
                <div className="relative">

                  <div className="w-16 h-16 rounded-full border-[4px] border-blue-200/20 border-t-blue-400 animate-spin" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <Wallet className="w-6 h-6 text-white" />
                  </div>
                </div>

                <h2 className="mt-5 text-white text-lg font-semibold">
                  Processing Transaction
                </h2>

                <p className="text-sm text-blue-100 mt-2 text-center leading-relaxed">
                  Waiting for blockchain confirmation...
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs text-blue-100 bg-white/10 px-3 py-2 rounded-full">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />

                  Network Active
                </div>
              </div>
            </div>
          )}

          {/* ==================================================
              SUCCESS RECEIPT
          ================================================== */}

          {txState === "success" && (
            <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">

              {/* HEADER */}

              <div className="relative bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 px-6 py-7">

                {/* CLOSE BUTTON */}

                <button
                  onClick={() => setTxState("idle")}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 transition flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-white" />
                </button>

                <div className="flex flex-col items-center">

                  {/* SUCCESS ICON */}

                  <div className="w-16 h-16 rounded-full bg-white/20 border border-white/30 flex items-center justify-center shadow-lg">

                    <Check className="w-8 h-8 text-white" />
                  </div>

                  <h2 className="mt-4 text-2xl font-semibold text-white">
                    Transaction Successful
                  </h2>

                  <p className="text-green-100 text-sm mt-1">
                    Vault transaction completed successfully
                  </p>
                </div>
              </div>

              {/* RECEIPT BODY */}

              <div className="p-6">

                <div className="space-y-4">

                  {/* TYPE */}

                  <div className="flex items-center justify-between">

                    <span className="text-gray-500 text-sm">
                      Transaction Type
                    </span>

                    <div className="flex items-center gap-2 font-medium text-gray-900 capitalize">

                      {txType === "deposit" ? (
                        <ArrowDownLeft className="w-4 h-4 text-blue-600" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4 text-purple-600" />
                      )}

                      {txType}
                    </div>
                  </div>

                  {/* STATUS */}

                  <div className="flex items-center justify-between">

                    <span className="text-gray-500 text-sm">
                      Status
                    </span>

                    <div className="flex items-center gap-2 text-green-600 font-medium">

                      <ShieldCheck className="w-4 h-4" />

                      Success
                    </div>
                  </div>

                  {/* FROM */}

                  <div className="flex items-center justify-between">

                    <span className="text-gray-500 text-sm">
                      From
                    </span>

                    <span className="text-gray-900 text-sm font-medium">
                      {address?.slice(0, 6)}...
                      {address?.slice(-4)}
                    </span>
                  </div>

                  {/* TO */}

                  <div className="flex items-center justify-between">

                    <span className="text-gray-500 text-sm">
                      To
                    </span>

                    <span className="text-gray-900 text-sm font-medium">
                      Vault Contract
                    </span>
                  </div>

                  {/* NETWORK */}

                  <div className="flex items-center justify-between">

                    <span className="text-gray-500 text-sm">
                      Network
                    </span>

                    <span className="text-gray-900 text-sm font-medium">
                      Ethereum
                    </span>
                  </div>
                </div>

                {/* HASH */}

                {txHash && (
                  <div className="mt-5 pt-5 border-t border-gray-100">

                    <div className="flex items-center justify-between mb-2">

                      <p className="text-xs text-gray-500">
                        Transaction Hash
                      </p>

                      <a
                        href={`https://etherscan.io/tx/${txHash}`}
                        target="_blank"
                        className="flex items-center gap-1 text-xs text-blue-600 hover:underline"
                      >
                        View
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-3">
                      <p className="text-[11px] text-gray-700 break-all leading-relaxed">
                        {txHash}
                      </p>
                    </div>
                  </div>
                )}

                {/* FOOTER */}

                <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500">

                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />

                  Blockchain confirmed successfully
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================================================
          MAIN GRID
      ================================================== */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* ==================================================
            DEPOSIT CARD
        ================================================== */}

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">

          {/* HEADER */}

          <div className="px-5 py-4 border-b border-gray-100">

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-base font-semibold text-gray-900">
                  Deposit Assets
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  Supply USDC into the vault strategy.
                </p>
              </div>

              <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center">
                <ArrowDownLeft className="w-4 h-4 text-blue-600" />
              </div>
            </div>
          </div>

          {/* BODY */}

          <div className="p-5">

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 transition focus-within:ring-2 focus-within:ring-blue-500/10">

              <div className="flex items-center justify-between gap-3">

                <input
                  value={depositAmount}
                  onChange={(e) =>
                    setDepositAmount(e.target.value)
                  }
                  placeholder="0.00"
                  className="bg-transparent outline-none text-2xl font-semibold text-gray-900 placeholder:text-gray-300 w-full"
                />

                <div className="bg-white border border-gray-200 rounded-xl px-3 py-2 flex items-center gap-2 shadow-sm shrink-0">

                  <div className="w-2 h-2 rounded-full bg-blue-500" />

                  <span className="text-sm font-medium">
                    USDC
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">

                <span className="text-[11px] text-gray-400">
                  Available Balance
                </span>

                <span className="text-[11px] font-medium text-gray-700">
                  0.00 USDC
                </span>
              </div>
            </div>

            {depositError && (
              <p className="mt-3 text-red-500 text-xs">
                {depositError}
              </p>
            )}

            <button
              onClick={handleDeposit}
              disabled={depositPending || depositConfirming}
              className="mt-4 w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition text-white py-3 rounded-2xl font-medium text-sm"
            >
              Deposit Into Vault
            </button>
          </div>
        </div>

        {/* ==================================================
            WITHDRAW CARD
        ================================================== */}

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">

          {/* HEADER */}

          <div className="px-5 py-4 border-b border-gray-100">

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-base font-semibold text-gray-900">
                  Withdraw Assets
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  Redeem your vault shares anytime.
                </p>
              </div>

              <div className="w-10 h-10 rounded-2xl bg-purple-50 flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4 text-purple-600" />
              </div>
            </div>
          </div>

          {/* BODY */}

          <div className="p-5">

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4">

              <div className="flex items-center justify-between gap-3">

                <input
                  value={withdrawAmount}
                  onChange={(e) =>
                    setWithdrawAmount(e.target.value)
                  }
                  placeholder="0"
                  className="bg-transparent outline-none text-2xl font-semibold text-gray-900 placeholder:text-gray-300 w-full"
                />

                <div className="bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-sm shrink-0">

                  <span className="text-sm font-medium">
                    Shares
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">

                <span className="text-[11px] text-gray-400">
                  Redeemable Shares
                </span>

                <span className="text-[11px] font-medium text-gray-700">
                  0 Shares
                </span>
              </div>
            </div>

            {withdrawError && (
              <p className="mt-3 text-red-500 text-xs">
                {withdrawError}
              </p>
            )}

            <button
              onClick={handleWithdraw}
              disabled={withdrawPending || withdrawConfirming}
              className="mt-4 w-full bg-gray-900 hover:bg-black disabled:opacity-50 transition text-white py-3 rounded-2xl font-medium text-sm"
            >
              Withdraw From Vault
            </button>
          </div>
        </div>

        {/* ==================================================
            ANALYTICS CARD
        ================================================== */}

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">

          {/* HEADER */}

          <div className="flex items-center justify-between">

            <div>

              <h3 className="text-base font-semibold text-gray-900">
                Vault Analytics
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                Live blockchain metrics
              </p>
            </div>

            <div className="w-10 h-10 rounded-2xl bg-green-50 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-green-600" />
            </div>
          </div>

          {/* STATS */}

          <div className="mt-5 space-y-4">

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                Total Value Locked
              </span>

              <span className="font-semibold text-gray-900">
                {formattedTVL}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                Vault Shares
              </span>

              <span className="font-medium text-gray-900">
                {formattedSupply}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                Management Fee
              </span>

              <span className="font-medium text-gray-900">
                0.50%
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                Performance Fee
              </span>

              <span className="font-medium text-gray-900">
                10%
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                Deposit Fee
              </span>

              <span className="font-medium text-green-600">
                0%
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                Withdrawal Fee
              </span>

              <span className="font-medium text-green-600">
                0%
              </span>
            </div>
          </div>

          {/* FOOTER */}

          <div className="mt-5 pt-4 border-t border-gray-100">

            <div className="flex items-center gap-2 text-xs text-gray-500">

              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />

              Real-time on-chain vault data
            </div>
          </div>
        </div>
      </div>
    </>
  );
}