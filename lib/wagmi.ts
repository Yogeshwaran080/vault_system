import {getDefaultConfig} from "@rainbow-me/rainbowkit";
import {sepolia} from "wagmi/chains";

export const config = getDefaultConfig(
    {
        appName:"Blocnexus",
        projectId:"b8d46da59b7b4c39c815ba7d601059e7",
        chains:[sepolia],
        ssr:false
    }
);