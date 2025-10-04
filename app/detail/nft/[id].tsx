import { SafeAreaView, ScrollView, Text, View, Pressable } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { MotiView } from 'moti';
import { IconArrowLeft, IconShoppingCart, IconDiamond, IconUsers } from '@tabler/icons-react-native';
import { useAuth } from "../../../src/providers/DappProviders";

const NFTS_DATA: Record<string, any> = {
  '1': { 
    title: 'CryptoPunk #1234', 
    price: '50 STX', 
    image: '🎨', 
    rarity: 'Rare',
    collection: 'CryptoPunks',
    owner: 'SP2J6Z...XYZ',
    attributes: ['Red Hair', 'Green Eyes', 'Earring'],
    description: 'Un CryptoPunk icónico de la colección original. Uno de los 10,000 únicos personajes generados algorítmicamente en la blockchain.',
    mintDate: '2021-03-15'
  },
  '2': { 
    title: 'Bored Ape #5678', 
    price: '80 STX', 
    image: '🐵', 
    rarity: 'Epic',
    collection: 'Bored Ape Yacht Club',
    owner: 'SP3K8B...ABC',
    attributes: ['Golden Fur', 'Laser Eyes', 'Crown'],
    description: 'Un Bored Ape único con características épicas. Miembro exclusivo del Yacht Club con acceso a eventos especiales.',
    mintDate: '2021-06-20'
  },
  '3': { 
    title: 'Cool Cat #999', 
    price: '35 STX', 
    image: '😺', 
    rarity: 'Common',
    collection: 'Cool Cats NFT',
    owner: 'SP1A2B...DEF',
    attributes: ['Blue Shirt', 'Smile', 'Hat'],
    description: 'Cool Cat adorable de la colección programáticamente generada. Cada gato tiene su propia personalidad única.',
    mintDate: '2021-07-10'
  },
  '4': { 
    title: 'Doodle #2468', 
    price: '60 STX', 
    image: '🎭', 
    rarity: 'Rare',
    collection: 'Doodles',
    owner: 'SP4C5D...GHI',
    attributes: ['Rainbow Hair', 'Glasses', 'Headphones'],
    description: 'Un Doodle colorido de la colección comunitaria. Arte único generado con amor y estilo.',
    mintDate: '2021-10-08'
  },
};

export default function NftDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { state: auth } = useAuth();
  
  const nft = NFTS_DATA[id as string];

  if (!nft) {
    return (
      <SafeAreaView className="flex-1 bg-slate-950 items-center justify-center">
        <Text className="text-white">NFT no encontrado</Text>
      </SafeAreaView>
    );
  }

  const handleBuy = () => {
    if (!auth.connected) {
      alert('Por favor conecta tu wallet primero');
      return;
    }
    // TODO: Implementar compra con contrato Clarity
    alert('Compra pendiente de implementación con smart contract');
  };

  const rarityColors: Record<string, string> = {
    'Common': 'text-slate-400',
    'Rare': 'text-blue-400',
    'Epic': 'text-purple-400',
    'Legendary': 'text-orange-400'
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Header */}
      <View className="px-6 py-4 flex-row items-center border-b border-slate-800 mt-12">
        <Pressable onPress={() => router.back()} className="mr-4">
          <IconArrowLeft color="#60a5fa" size={24} />
        </Pressable>
        <Text className="text-white text-xl font-bold">NFT Detalle</Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          className="p-6"
        >
          {/* Hero Image */}
          <View className="bg-gradient-to-br from-blue-600/30 to-purple-900/30 rounded-3xl aspect-square items-center justify-center mb-6 border border-blue-500/20">
            <Text className="text-9xl">{nft.image}</Text>
          </View>

          {/* Title & Price */}
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-1 mr-4">
              <Text className="text-white text-3xl font-bold mb-2">{nft.title}</Text>
              <Text className="text-slate-400 text-sm">{nft.collection}</Text>
            </View>
            <View className="bg-blue-600 px-6 py-3 rounded-2xl">
              <Text className="text-white text-xl font-bold">{nft.price}</Text>
            </View>
          </View>

          {/* Meta Info */}
          <View className="flex-row space-x-4 mb-6">
            <View className="flex-row items-center bg-slate-900/50 px-4 py-2 rounded-xl border border-slate-800">
              <IconDiamond color="#60a5fa" size={18} />
              <Text className={`ml-2 text-sm font-semibold ${rarityColors[nft.rarity]}`}>
                {nft.rarity}
              </Text>
            </View>
            <View className="flex-row items-center bg-slate-900/50 px-4 py-2 rounded-xl border border-slate-800">
              <IconUsers color="#64748b" size={18} />
              <Text className="text-slate-300 ml-2 text-sm font-mono">{nft.owner}</Text>
            </View>
          </View>

          {/* Attributes */}
          <View className="mb-6">
            <Text className="text-slate-400 text-sm mb-3">Atributos</Text>
            <View className="flex-row flex-wrap gap-2">
              {nft.attributes.map((attr: string, idx: number) => (
                <View key={idx} className="bg-blue-600/20 px-4 py-2 rounded-xl border border-blue-500/30">
                  <Text className="text-blue-300 text-sm font-semibold">{attr}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Description */}
          <View className="mb-6">
            <Text className="text-slate-400 text-sm mb-2">Descripción</Text>
            <Text className="text-slate-200 text-base leading-6">{nft.description}</Text>
          </View>

          {/* Mint Date */}
          <View className="mb-6">
            <Text className="text-slate-400 text-sm mb-1">Fecha de Minteo</Text>
            <Text className="text-white text-base">{nft.mintDate}</Text>
          </View>

          {/* Buy Button */}
          <Pressable
            onPress={handleBuy}
            className="bg-blue-600 py-4 rounded-2xl flex-row items-center justify-center mb-8"
            style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
          >
            <IconShoppingCart color="#fff" size={24} />
            <Text className="text-white text-lg font-bold ml-3">
              {auth.connected ? 'Comprar NFT' : 'Conectar Wallet'}
            </Text>
          </Pressable>
        </MotiView>
      </ScrollView>
    </SafeAreaView>
  );
}
