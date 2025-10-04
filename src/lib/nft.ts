import { uintCV } from '@stacks/transactions';
import { callReadOnly, StacksNetworkConfig } from './stacks';

export interface Sip009Holding {
  contractId: string;
  tokenId: string;
  assetIdentifier: string;
  tokenUri?: string;
}

export async function fetchSip009Holdings({
  address,
  network,
}: {
  address: string;
  network: StacksNetworkConfig;
}) {
  const url = `${network.apiUrl}/extended/v1/tokens/nft/holdings?principal=${address}&limit=200`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('No se pudo cargar los NFTs');
  const json = await res.json();
  const holdings: Sip009Holding[] = json.results.map((item: any) => ({
    contractId: item.asset_identifier.split('::')[0],
    assetIdentifier: item.asset_identifier,
    tokenId: item.value.repr.replace('u', ''),
    tokenUri: item.token_metadata?.token_uri,
  }));
  return holdings;
}

export async function fetchTokenMetadata(uri: string) {
  const res = await fetch(resolveMetadataUri(uri), { cache: 'no-cache' });
  if (!res.ok) throw new Error('No se pudo leer la metadata NFT');
  return res.json();
}

export function resolveMetadataUri(uri: string) {
  if (uri.startsWith('ipfs://')) {
    return `https://cloudflare-ipfs.com/ipfs/${uri.replace('ipfs://', '')}`;
  }
  return uri;
}

export async function resolveMetadataFromUri(uri: string) {
  return fetchTokenMetadata(uri);
}

export async function fetchTokenOwner({
  contractAddress,
  contractName,
  tokenId,
  network,
}: {
  contractAddress: string;
  contractName: string;
  tokenId: bigint;
  network: StacksNetworkConfig;
}) {
  const result = await callReadOnly({
    contractAddress,
    contractName,
    functionName: 'get-owner',
    functionArgs: [uintCV(tokenId)],
    senderAddress: contractAddress,
    network,
  });
  return result?.value ?? null;
}
