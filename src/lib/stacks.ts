import { StacksMainnet, StacksTestnet } from '@stacks/network';

/** Config general de red que usa la app */
export interface StacksNetworkConfig {
  /** 'mainnet' | 'testnet' */
  name: 'mainnet' | 'testnet';
  /** Base REST para la Hiro API (por ej. https://api.hiro.so) */
  apiBase: string;
  /** Base WebSocket para suscripciones (por ej. wss://api.mainnet.hiro.so) */
  wsBase: string;
  /** URL del Explorer (para linkear txs y direcciones) */
  explorer: string;
  /** Objeto de @stacks/network útil para Stacks Connect / stacks.js */
  stacksJs: StacksMainnet | StacksTestnet;
}

/** URLs por defecto para Hiro API/Explorer por red */
export function getDefaultHiroUrls(name: 'mainnet' | 'testnet') {
  const MAINNET_API =
    process.env.EXPO_PUBLIC_HIRO_API_MAINNET ??
    process.env.HIRO_API_MAINNET ??
    'https://api.hiro.so';
  const TESTNET_API =
    process.env.EXPO_PUBLIC_HIRO_API_TESTNET ??
    process.env.HIRO_API_TESTNET ??
    'https://api.testnet.hiro.so';

  // Para WS, Hiro documenta sockets en api.{network}.hiro.so
  const MAINNET_WS =
    process.env.EXPO_PUBLIC_HIRO_WS_MAINNET ??
    'wss://api.mainnet.hiro.so';
  const TESTNET_WS =
    process.env.EXPO_PUBLIC_HIRO_WS_TESTNET ??
    'wss://api.testnet.hiro.so';

  const explorerBase = 'https://explorer.hiro.so';

  if (name === 'mainnet') {
    return {
      apiBase: MAINNET_API,
      wsBase: MAINNET_WS,
      explorer: `${explorerBase}?chain=mainnet`,
    };
  }
  return {
    apiBase: TESTNET_API,
    wsBase: TESTNET_WS,
    explorer: `${explorerBase}?chain=testnet`,
  };
}

/** Crea el objeto de red por defecto a partir del nombre ('mainnet' | 'testnet') */
export function DEFAULT_NETWORK(
  name: 'mainnet' | 'testnet' = (process.env.EXPO_PUBLIC_STACKS_NETWORK as 'mainnet' | 'testnet') ?? 'testnet'
): StacksNetworkConfig {
  const urls = getDefaultHiroUrls(name);
  const stacksJs =
    name === 'mainnet'
      ? new StacksMainnet({ url: urls.apiBase })
      : new StacksTestnet({ url: urls.apiBase });

  return {
    name,
    apiBase: urls.apiBase,
    wsBase: urls.wsBase,
    explorer: urls.explorer,
    stacksJs,
  };
}

/* ============================
 *    BALANCES (cuenta)
 * ============================ */

type FungibleMap = Record<
  string,
  {
    balance: string; // en unidades del token (normalmente enteras antes de aplicar "decimals")
    total_received?: string;
    total_sent?: string;
    // otros campos posibles según el indexer...
  }
>;

type HiroBalancesResponse = {
  stx: {
    balance: string; // en microstacks (ustx)
    locked?: string;
    unlock_height?: number;
    total_sent?: string;
    total_received?: string;
  };
  fungible_tokens?: FungibleMap;
  non_fungible_tokens?: Record<string, unknown>;
};

/** Estructura retornada por esta utilidad (simplificada para la app) */
export interface SimpleBalances {
  /** Balance STX en microstacks (string) */
  stx: string;
  /** Resumen de tokens SIP-010 (si quieres mostrarlos más tarde) */
  sip10: Array<{
    contractId: string;
    balance: string; // tal cual viene de la API (antes de aplicar "decimals")
  }>;
}

/**
 * Lee balances de una dirección usando la Hiro API.
 * - Retorna STX (en microstacks) + un arreglo simplificado de tokens SIP-010.
 *
 * @param address Dirección Stacks (SP... / ST...)
 * @param network Config de red (usa DEFAULT_NETWORK(...) para obtenerla)
 */
export async function fetchAccountBalances({
  address,
  network,
}: {
  address: string;
  network: StacksNetworkConfig;
}): Promise<SimpleBalances> {
  if (!address) throw new Error('address requerido');

  // Endpoint oficial de balances por address:
  // GET {apiBase}/extended/v1/address/{principal}/balances
  const url = `${network.apiBase}/extended/v1/address/${address}/balances`;

  const res = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!res.ok) {
    const text = await safeText(res);
    throw new Error(
      `Error al consultar balances (${res.status}): ${text || res.statusText}`
    );
  }

  const data = (await res.json()) as HiroBalancesResponse;

  const stx = data?.stx?.balance ?? '0';

  const sip10: SimpleBalances['sip10'] = [];
  if (data?.fungible_tokens) {
    for (const [contractId, info] of Object.entries(data.fungible_tokens)) {
      sip10.push({
        contractId,
        balance: info.balance ?? '0',
      });
    }
  }

  return { stx, sip10 };
}

/* ============================
 *    Helpers
 * ============================ */

async function safeText(res: Response) {
  try {
    return await res.text();
  } catch {
    return '';
  }
}

// Exports adicionales útiles en la app
export { getDefaultHiroUrls };
export type { HiroBalancesResponse };
