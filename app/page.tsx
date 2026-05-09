import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import StatCard from "../components/dashboard/StatCard";
import VaultActions from "../components/layout/VaultActions";

import WalletGate from "../components/layout/WalletGate";

export default function Page() {
  return (
    <div className="h-screen bg-[#f5f7fb] flex overflow-hidden">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="flex-1 px-6 py-5 relative">

        {/* =========================================
            WALLET CONNECTION OVERLAY
        ========================================= */}
        <WalletGate />

        {/* Scroll container */}
        <div
          className="h-full flex flex-col gap-5 overflow-y-auto pr-2
          scrollbar-thin scrollbar-thumb-transparent hover:scrollbar-thumb-gray-300 scrollbar-track-transparent"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "transparent transparent",
          }}
        >
          {/* TOPBAR */}
          <Topbar />

          {/* CONTENT */}
          <div className="flex-1 flex items-start justify-center">
            <div className="w-full max-w-5xl space-y-5">
              <StatCard />
              <VaultActions />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}