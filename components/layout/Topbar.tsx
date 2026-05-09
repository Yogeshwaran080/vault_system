"use client";

import { Bell, Moon, Globe, ChevronDown } from "lucide-react";
import { useChainId, useChains } from "wagmi";
import { useState } from "react";

export default function Topbar() {
  const chainId = useChainId();
  const chains = useChains();

  const activeChain = chains.find((c) => c.id === chainId);

  const [open, setOpen] = useState(false);

  const switchNetwork = async (targetChainId: number) => {
    try {
      if (!window.ethereum) return;

      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: `0x${targetChainId.toString(16)}` }],
      });

      setOpen(false);
    } catch (err) {
      console.error("Network switch failed", err);
    }
  };

  return (
    <div
      className="sticky top-0 z-50 
      bg-[#f5f7fb]/80 backdrop-blur-md
      border-b border-gray-200"
    >
      <div className="flex justify-end items-center h-14 px-4 gap-3 relative">
        {/* Network Dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 bg-white border border-gray-200 
            px-3 py-2 rounded-xl shadow-sm hover:shadow-md transition-all text-sm"
          >
            <Globe size={15} />
            <span className="max-w-[120px] truncate">
              {activeChain ? activeChain.name : "Not Connected"}
            </span>
            <ChevronDown size={15} />
          </button>

          {/* Dropdown */}
          {open && (
            <div
              className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 
              rounded-xl shadow-lg overflow-hidden z-50"
            >
              {chains.map((chain) => (
                <button
                  key={chain.id}
                  onClick={() => switchNetwork(chain.id)}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-all ${
                    chain.id === chainId ? "bg-gray-100 font-medium" : ""
                  }`}
                >
                  {chain.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Theme */}
        <button
          className="w-9 h-9 flex items-center justify-center rounded-xl 
          bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all"
        >
          <Moon size={16} />
        </button>

        {/* Notifications */}
        <button
          className="w-9 h-9 flex items-center justify-center rounded-xl 
          bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all relative"
        >
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </div>
    </div>
  );
}