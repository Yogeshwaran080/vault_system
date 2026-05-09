"use client";

import { useMemo } from "react";
import { useVault } from "@/hooks/useVault";
import { Lock, TrendingUp, User, Wallet } from "lucide-react";

export default function VaultStats() {
  const { totalAssets, totalSupply, userShares } = useVault();

  // RAW VALUES
  const tvl = totalAssets?.toString() ?? "0";
  const shares = userShares?.toString() ?? "0";

  // SHARE PRICE FORMULA
  // sharePrice = totalAssets / totalSupply
  const sharePrice =
    totalAssets && totalSupply && totalSupply > 0
      ? Number(totalAssets) / Number(totalSupply)
      : 1;

  // USER VALUE
  const userValue =
    userShares && totalAssets && totalSupply && totalSupply > 0
      ? (Number(userShares) * Number(totalAssets)) /
        Number(totalSupply)
      : 0;

  const stats = useMemo(
    () => [
      {
        title: "Total Value Locked",
        value: `$${tvl}`,
        change: "+0.42%",
        time: "24h",
        icon: Lock,
        color: "bg-blue-100 text-blue-600",
      },
      {
        title: "Share Price",
        value: `$${sharePrice.toFixed(4)}`,
        change: "+0.18%",
        time: "24h",
        icon: TrendingUp,
        color: "bg-green-100 text-green-600",
      },
      {
        title: "Your Shares",
        value: shares,
        change: "+0.06%",
        time: "24h",
        icon: User,
        color: "bg-purple-100 text-purple-600",
      },
      {
        title: "Your Value",
        value: `$${userValue.toFixed(2)}`,
        change: "+0.73%",
        time: "24h",
        icon: Wallet,
        color: "bg-orange-100 text-orange-600",
      },
    ],
    [tvl, shares, sharePrice, userValue]
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((item, i) => {
        const Icon = item.icon;

        return (
          <div
            key={i}
            className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 flex items-center justify-center rounded-xl ${item.color}`}
                >
                  <Icon size={18} />
                </div>

                <p className="text-sm text-gray-600 font-medium">
                  {item.title}
                </p>
              </div>
            </div>

            {/* Main Value */}
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 break-all">
              {item.value}
            </h2>

            {/* Bottom */}
            <div className="flex items-center gap-2 mt-4 text-sm">
              <span className="text-green-500 font-semibold">
                {item.change}
              </span>

              <span className="text-gray-400">
                {item.time}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}