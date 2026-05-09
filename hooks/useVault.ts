import { useAccount, useReadContract } from "wagmi";
import { VAULT_ABI } from "../abi/vault";
import { CONTRACTS } from "../lib/contracts";

export function useVault() {
  const { address } = useAccount();

  // 🟢 totalAssets (vault TVL)
  const { data: totalAssets } = useReadContract({
    address: CONTRACTS.VAULT,
    abi: VAULT_ABI,
    functionName: "totalAssets",
  });

  // 🟢 totalSupply (vault shares)
  const { data: totalSupply } = useReadContract({
    address: CONTRACTS.VAULT,
    abi: VAULT_ABI,
    functionName: "totalSupply",
  });

  // 🟢 user share balance
  const { data: userShares } = useReadContract({
    address: CONTRACTS.VAULT,
    abi: VAULT_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
  });

  // 🟢 token asset address (USDC / ETH / etc)
  const { data: asset } = useReadContract({
    address: CONTRACTS.VAULT,
    abi: VAULT_ABI,
    functionName: "asset",
  });

  return {
    totalAssets: totalAssets as bigint | undefined,
    totalSupply: totalSupply as bigint | undefined,
    userShares: userShares as bigint | undefined,
    asset: asset as `0x${string}` | undefined,
  };
}