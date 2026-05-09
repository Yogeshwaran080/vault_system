"use client";

import "@rainbow-me/rainbowkit/styles.css";
import "./globals.css";
import {ReactNode} from "react";
import {WagmiProvider} from "wagmi";
import {QueryClient,QueryClientProvider} from "@tanstack/react-query";
import {RainbowKitProvider} from "@rainbow-me/rainbowkit";

import {config} from "../lib/wagmi"; 

const queryclient = new QueryClient();

export default function RootLayout(
  {children,}:{children:ReactNode}
){
  return(
    <html lang="en">
      <body>
        <QueryClientProvider client={queryclient}>
            <WagmiProvider config={config}>
              <RainbowKitProvider>
                 {children}
              </RainbowKitProvider>
            </WagmiProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}