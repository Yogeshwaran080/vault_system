"use client";

import { ShieldCheck, Wallet } from "lucide-react";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function WalletGate() {
  const { isConnected } = useAccount();

  // If connected → don't show overlay
  if (isConnected) return null;

  return (
    <div className="absolute inset-0 z-[200] flex items-center justify-center">

      {/* BLUR BACKDROP */}
      <div className="absolute inset-0 bg-white/40 backdrop-blur-xl" />

      {/* CARD */}
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/40 bg-white/80 backdrop-blur-2xl shadow-2xl p-8">

        {/* ICON */}
        <div className="mx-auto w-20 h-20 rounded-3xl bg-blue-50 flex items-center justify-center shadow-sm border border-blue-100">

          <Wallet className="w-10 h-10 text-blue-600" />
        </div>

        {/* TITLE */}
        <div className="mt-6 text-center">

          <h2 className="text-2xl font-semibold text-gray-900">
            Connect Wallet
          </h2>

          <p className="text-sm text-gray-500 mt-2 leading-relaxed">
            Connect your crypto wallet to access vault
            deposits, withdrawals, and real-time analytics.
          </p>
        </div>

        {/* FEATURES
        <div className="mt-6 space-y-3"> */}

          {/* <div className="flex items-center gap-3 text-sm text-gray-700">
            <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-green-600" />
            </div>

            Secure blockchain authentication
          </div> */}

          {/* <div className="flex items-center gap-3 text-sm text-gray-700">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
              <Wallet className="w-4 h-4 text-blue-600" />
            </div>

            Access vault management dashboard
          </div>
        </div> */}

        {/* CONNECT BUTTON */}
        <div className="mt-8 flex justify-center">

          <div className="scale-[1.05]">
            <ConnectButton />
          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-6 pt-5 border-t border-gray-200">

          <div className="flex items-center justify-center gap-2 text-xs text-gray-500">

            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />

            Ethereum wallet connection required
          </div>
        </div>
      </div>
    </div>
  );
}