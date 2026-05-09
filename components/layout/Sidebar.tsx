"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import {
  LayoutDashboard,
  Wallet,
  ArrowDownToLine,
  BarChart3,
  History,
  Settings,
  ChevronRight,
} from "lucide-react";

export default function Sidebar() {
  const sidebarItems = [
    {
      name: "Overview",
      icon: LayoutDashboard,
      active: true,
    },
    {
      name: "Deposit",
      icon: Wallet,
    },
    {
      name: "Withdraw",
      icon: ArrowDownToLine,
    },
    {
      name: "Analytics",
      icon: BarChart3,
    },
    {
      name: "Transactions",
      icon: History,
    },
    {
      name: "Settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="w-[285px] h-screen bg-white border-r border-gray-200 overflow-hidden">
      {/* SCROLLABLE SIDEBAR */}
      <div
        className="
          h-full
          overflow-y-auto
          px-5
          py-5
          flex
          flex-col
          
          [&::-webkit-scrollbar]:w-[4px]
          [&::-webkit-scrollbar-track]:bg-transparent
          [&::-webkit-scrollbar-thumb]:bg-transparent
          hover:[&::-webkit-scrollbar-thumb]:bg-gray-300
          [&::-webkit-scrollbar-thumb]:rounded-full
        "
      >
        {/* LOGO */}
        <div className="flex items-center gap-3 mb-6 flex-shrink-0">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-lg font-bold shadow-md">
            B
          </div>

          <div>
            <h1 className="text-[18px] font-bold leading-none text-gray-900">
              BlocNexus
            </h1>

            <p className="text-gray-500 text-[10px] mt-1">
              Vault Dashboard
            </p>
          </div>
        </div>

        {/* MENU */}
        <div className="space-y-1 flex-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-all duration-200 ${
                  item.active
                    ? "bg-blue-50 text-blue-600"
                    : "hover:bg-gray-100 text-gray-600"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      item.active
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <Icon size={15} />
                  </div>

                  <span className="text-[13px] font-medium">
                    {item.name}
                  </span>
                </div>

                <ChevronRight
                  size={13}
                  className="opacity-40"
                />
              </button>
            );
          })}
        </div>

        {/* CONNECT WALLET CARD */}
        <div className="mt-5 flex-shrink-0">
          <div className="bg-[#f7f8fc] rounded-2xl border border-gray-200 p-4">
            <div className="mb-3">
              <h2 className="text-[15px] font-semibold text-gray-900 mb-1">
                Wallet Access
              </h2>

              <p className="text-gray-500 text-[11px] leading-relaxed">
                Connect your wallet to access vault features.
              </p>
            </div>

            {/* CONNECT BUTTON */}
            <div className="w-full overflow-hidden rounded-xl">
              <ConnectButton />
            </div>
          </div>

          {/* FOOTER */}
          <div className="mt-3 flex items-center justify-between text-[10px] text-gray-400 px-1">
            <span>BlocNexus</span>

            <span>v1.0.0</span>
          </div>
        </div>
      </div>
    </aside>
  );
}