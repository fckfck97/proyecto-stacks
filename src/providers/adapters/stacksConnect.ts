// src/adapters/stacksConnect.ts
import { Platform } from "react-native";
import * as Linking from "expo-linking";
import type { StacksNetworkConfig } from "../../lib/stacks";

type WebConnectResult = {
  address: string;
  profile?: any;
  appPrivateKey?: string;
  authPayload?: any;
};

let webAuth: any | null = null;

async function ensureWebStacksConnect() {
  if (webAuth) return webAuth;
  // Se importan SOLO en web:
  const [{ showConnect, openSTXTransfer, openContractCall }, { AppConfig, UserSession }] =
    await Promise.all([
      import("@stacks/connect"),
      import("@stacks/auth"),
    ]);
  webAuth = { showConnect, openSTXTransfer, openContractCall, AppConfig, UserSession };
  return webAuth;
}

// WEB: login con @stacks/connect
export async function connectWeb({ appName = "Stacks Dapp" }: { appName?: string; }) {
  const { showConnect, AppConfig, UserSession } = await ensureWebStacksConnect();
  const appDomain = "https://3j3gvvdp-3000.use2.devtunnels.ms"; // o tu dominio en producción
  const session = new UserSession({ appConfig: new AppConfig(["store_write", "publish_data"], appDomain) });

  await new Promise<void>((resolve, reject) => {
    showConnect({
      userSession: session,
      appDetails: { name: appName, icon: "" },
      onFinish: () => resolve(),
      onCancel: () => reject(new Error("Conexión cancelada")),
    });
  });

  if (session.isSignInPending()) await session.handlePendingSignIn();
  const data: any = session.loadUserData();
  const addr = data?.profile?.stxAddress?.testnet || data?.profile?.stxAddress?.mainnet;
  if (!addr) throw new Error("No se pudo resolver la dirección STX");
  return { address: addr, profile: data?.profile, appPrivateKey: data?.appPrivateKey, authPayload: data } as WebConnectResult;
}

// NATIVO: redirige SIEMPRE a Universal/App Link
export async function connectNative({
  network,
  bridgeUrl,            // URL a tu página web "puente" que usa sats-connect
  redirectPath = "auth-callback.web", // ruta de retorno en tu app
}: { network: StacksNetworkConfig; bridgeUrl: string; redirectPath?: string; }) {
  // SIEMPRE usa Universal Link - no custom scheme desde webview
  const redirectUri = `https://3j3gvvdp-3000.use2.devtunnels.ms/${redirectPath}`;

  const dappUrl = `${bridgeUrl}?redirect=${encodeURIComponent(redirectUri)}&network=${encodeURIComponent(network.name)}`;
  
  // Universal / App Links de Xverse -> abre su navegador in-app
  const xverseInApp = `https://connect.xverse.app/browser?url=${encodeURIComponent(dappUrl)}`;
  await Linking.openURL(xverseInApp);
  // La app recibirá el Universal Link y abrirá automáticamente
}

// (Opcional) helpers para transfer/contract-call via web.
// En móvil harías un flujo similar: abrir otra página puente que use sats-connect stx_signTransaction.
export async function openSTXTransferWeb(args: any) {
  const { openSTXTransfer } = await ensureWebStacksConnect();
  return openSTXTransfer(args);
}
export async function openContractCallWeb(args: any) {
  const { openContractCall } = await ensureWebStacksConnect();
  return openContractCall(args);
}
