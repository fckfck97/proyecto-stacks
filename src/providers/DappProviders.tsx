// src/providers/DappProviders.tsx
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState, useRef, PropsWithChildren } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import * as Linking from "expo-linking";
import { Platform } from "react-native";
import { DEFAULT_NETWORK, StacksNetworkConfig, fetchAccountBalances } from "../lib/stacks";
import { fetchSip009Holdings, Sip009Holding } from "../lib/nft";
import { connectWeb, connectNative } from "./adapters/stacksConnect";

type AuthState = { connected: boolean; address?: string; profile?: any; loading: boolean; };
type AuthCtx = { state: AuthState; connect: () => Promise<void>; disconnect: () => Promise<void>; };

const AuthContext = createContext<AuthCtx | undefined>(undefined);
const NetworkContext = createContext<{ network: StacksNetworkConfig; switchNetwork: (n: "testnet"|"mainnet")=>void; }|undefined>(undefined);
const WalletContext = createContext<{ address?: string; balances: { stx: string; nfts: Sip009Holding[]; lastSync?: number }; refreshBalances: ()=>Promise<void> }|undefined>(undefined);

const NetworkProvider = ({ children }: PropsWithChildren) => {
  const [name, setName] = useState<"testnet"|"mainnet">((process.env.EXPO_PUBLIC_STACKS_NETWORK as any) || "testnet");
  const network = useMemo(() => DEFAULT_NETWORK(name), [name]);
  const value = useMemo(() => ({ network, switchNetwork: setName }), [network]);
  return <NetworkContext.Provider value={value}>{children}</NetworkContext.Provider>;
};

export const useNetwork = () => { const ctx = useContext(NetworkContext)!; return ctx; };

const AuthProvider = ({ children }: PropsWithChildren) => {
  const { network } = useNetwork();
  const [state, setState] = useState<AuthState>({ connected: false, loading: false });
  const handledRef = useRef(false);

  // Handler común para procesar URL de autenticación (evita dobles disparos)
  const handleAuthCallbackUrl = useCallback((url: string | null) => {
    if (!url || handledRef.current) return;

    try {
      const { path, queryParams } = Linking.parse(url);
      // Cualquier host, mientras el path sea /auth-callback.web
      if ((path || "").replace(/^\//, "") === "auth-callback.web") {
        handledRef.current = true;
        if (queryParams?.address) {
          setState({
            connected: true,
            address: String(queryParams.address),
            profile: undefined,
            loading: false,
          });
        } else {
          setState({ connected: false, loading: false });
        }
      }
    } catch (error) {
      // Fallback para URLs problemáticas
      console.warn("Error procesando URL:", error);
    }
  }, []);

  // Listener runtime para deep links
  useEffect(() => {
    const sub = Linking.addEventListener("url", ({ url }) => handleAuthCallbackUrl(url));
    return () => sub.remove();
  }, [handleAuthCallbackUrl]);

  // Soporte cold start (app cerrada)
  useEffect(() => {
    Linking.getInitialURL().then(handleAuthCallbackUrl).catch(() => {});
  }, [handleAuthCallbackUrl]);

  const connect = useCallback(async () => {
    setState(s => ({ ...s, loading: true }));
    handledRef.current = false; // Reset para permitir nueva conexión
    
    if (Platform.OS === "web") {
      const r = await connectWeb({ appName: process.env.EXPO_PUBLIC_APP_NAME || "Stacks Store" });
      setState({ connected: true, address: r.address, profile: r.profile, loading: false });
    } else {
      // Página puente pública que corre sats-connect
      const bridgeUrl = "https://3j3gvvdp-3000.use2.devtunnels.ms/connect";
      await connectNative({ network, bridgeUrl });
      // Nota: el estado se actualiza en el listener cuando llega el deep link
      setState(s => ({ ...s, loading: false }));
    }
  }, [network]);

  const disconnect = useCallback(async () => {
    handledRef.current = false; // Reset para permitir nueva conexión
    setState({ connected: false, loading: false });
  }, []);

  const value = useMemo<AuthCtx>(() => ({ state, connect, disconnect }), [state, connect, disconnect]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext)!;

const WalletProvider = ({ children }: PropsWithChildren) => {
  const { state } = useAuth();
  const { network } = useNetwork();
  const [balances, setBalances] = useState<{ stx: string; nfts: Sip009Holding[]; lastSync?: number }>({ stx: "0", nfts: [] });

  const refreshBalances = useCallback(async () => {
    if (!state.address) return;
    const [bals, nfts] = await Promise.all([
      fetchAccountBalances({ address: state.address, network }),
      fetchSip009Holdings({ address: state.address, network }),
    ]);
    setBalances({ stx: bals.stx, nfts, lastSync: Date.now() });
  }, [state.address, network]);

  useEffect(() => { if (state.address) refreshBalances().catch(()=>{}); }, [state.address, network, refreshBalances]);

  return <WalletContext.Provider value={{ address: state.address, balances, refreshBalances }}>{children}</WalletContext.Provider>;
};

export const useWallet = () => useContext(WalletContext)!;

export const DappProviders = ({ children }: PropsWithChildren) => (
  <GestureHandlerRootView style={{ flex: 1, backgroundColor: "#020617" }}>
    <NetworkProvider>
      <AuthProvider>
        <WalletProvider>{children}</WalletProvider>
      </AuthProvider>
    </NetworkProvider>
  </GestureHandlerRootView>
);
