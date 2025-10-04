import { useState } from 'react';
import { ScrollView, Pressable, SafeAreaView, Text, View, Image } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { MotiView } from 'moti';
import { IconWallet, IconLogin, IconLogout, IconMovie, IconPalette, IconToolsKitchen2 } from '@tabler/icons-react-native';
import { useAuth } from "../src/providers/DappProviders";

type Tab = 'cine' | 'nft' | 'comida';

const MOVIES = [
  { id: '1', title: 'Inception', price: '10 STX', image: '🎬', category: 'Sci-Fi' },
  { id: '2', title: 'Interstellar', price: '12 STX', image: '🚀', category: 'Sci-Fi' },
  { id: '3', title: 'The Matrix', price: '8 STX', image: '💊', category: 'Action' },
  { id: '4', title: 'Avatar', price: '15 STX', image: '🌿', category: 'Adventure' },
];

const NFTS = [
  { id: '1', title: 'CryptoPunk #1234', price: '50 STX', image: '🎨', rarity: 'Rare' },
  { id: '2', title: 'Bored Ape #5678', price: '80 STX', image: '🐵', rarity: 'Epic' },
  { id: '3', title: 'Cool Cat #999', price: '35 STX', image: '😺', rarity: 'Common' },
  { id: '4', title: 'Doodle #2468', price: '60 STX', image: '🎭', rarity: 'Rare' },
];

const FOOD = [
  { id: '1', title: 'Pizza Margherita', price: '5 STX', image: '🍕', restaurant: 'Italiano' },
  { id: '2', title: 'Sushi Combo', price: '8 STX', image: '🍣', restaurant: 'Tokyo Kitchen' },
  { id: '3', title: 'Burger Deluxe', price: '6 STX', image: '🍔', restaurant: 'Grill House' },
  { id: '4', title: 'Pasta Carbonara', price: '7 STX', image: '🍝', restaurant: 'Italiano' },
];

export default function HomeScreen() {
  const router = useRouter();
  const { state: auth, connect, disconnect } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('cine');

  const handleLogin = async () => {
    try {
      await connect();
    } catch (error) {
      console.error('Error al conectar:', error);
    }
  };

  const handleDisconnect = async () => {
    try {
      await disconnect();
    } catch (error) {
      console.error('Error al desconectar:', error);
    }
  };

  const renderProducts = () => {
    const data = activeTab === 'cine' ? MOVIES : activeTab === 'nft' ? NFTS : FOOD;
    
    return (
      <View className="flex-row flex-wrap justify-between">
        {data.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => router.push(`/detail/${activeTab}/${item.id}`)}
            className="w-[48%] mb-4 bg-slate-900/50 rounded-2xl overflow-hidden border border-blue-500/20"
          >
            <MotiView
              from={{ opacity: 0, translateY: 20 }}
              animate={{ opacity: 1, translateY: 0 }}
            >
              <View className="aspect-square bg-gradient-to-br from-blue-600/20 to-blue-900/20 items-center justify-center">
                <Text className="text-6xl">{item.image}</Text>
              </View>
              <View className="p-4">
                <Text className="text-white font-bold text-sm mb-1" numberOfLines={1}>
                  {item.title}
                </Text>
                <Text className="text-slate-400 text-xs mb-2">
                  {'category' in item ? item.category : 'rarity' in item ? item.rarity : item.restaurant}
                </Text>
                <View className="flex-row items-center justify-between">
                  <Text className="text-blue-400 font-bold">{item.price}</Text>
                  <View className="bg-blue-500/20 px-3 py-1 rounded-full">
                    <Text className="text-blue-300 text-xs font-semibold">Ver</Text>
                  </View>
                </View>
              </View>
            </MotiView>
          </Pressable>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Header */}
      <View className="px-6 py-4 border-b border-slate-800 mt-12">
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-white text-2xl font-bold">Stacks Store</Text>
            <Text className="text-slate-400 text-sm mt-1">
              {auth.connected ? `🟢 ${auth.address?.slice(0, 8)}...` : 'Desconectado'}
            </Text>
          </View>
          
          {!auth.connected ? (
            <Pressable
              onPress={handleLogin}
              className="flex-row items-center bg-blue-600 px-4 py-3 rounded-xl"
              disabled={auth.loading}
            >
              <IconLogin color="#fff" size={20} />
              <Text className="text-white ml-2 font-semibold">
                {auth.loading ? 'Conectando...' : 'Conectar'}
              </Text>
            </Pressable>
          ) : (
            <Pressable
              onPress={handleDisconnect}
              className="flex-row items-center bg-red-600 px-4 py-3 rounded-xl"
            >
              <IconLogout color="#fff" size={20} />
              <Text className="text-white ml-2 font-semibold">Desconectar</Text>
            </Pressable>
          )}
        </View>
      </View>

      {/* Tabs */}
      <View className="px-6 py-4 flex-row space-x-3">
        <Pressable
          onPress={() => setActiveTab('cine')}
          className={`flex-1 flex-row items-center justify-center py-3 rounded-xl ${
            activeTab === 'cine' ? 'bg-blue-600' : 'bg-slate-800'
          }`}
        >
          <IconMovie color={activeTab === 'cine' ? '#fff' : '#64748b'} size={20} />
          <Text className={`ml-2 font-semibold ${activeTab === 'cine' ? 'text-white' : 'text-slate-400'}`}>
            Cine
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab('nft')}
          className={`flex-1 flex-row items-center justify-center py-3 rounded-xl ${
            activeTab === 'nft' ? 'bg-blue-600' : 'bg-slate-800'
          }`}
        >
          <IconPalette color={activeTab === 'nft' ? '#fff' : '#64748b'} size={20} />
          <Text className={`ml-2 font-semibold ${activeTab === 'nft' ? 'text-white' : 'text-slate-400'}`}>
            NFT
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab('comida')}
          className={`flex-1 flex-row items-center justify-center py-3 rounded-xl ${
            activeTab === 'comida' ? 'bg-blue-600' : 'bg-slate-800'
          }`}
        >
          <IconToolsKitchen2 color={activeTab === 'comida' ? '#fff' : '#64748b'} size={20} />
          <Text className={`ml-2 font-semibold ${activeTab === 'comida' ? 'text-white' : 'text-slate-400'}`}>
            Comida
          </Text>
        </Pressable>
      </View>

      {/* Products Grid */}
      <ScrollView className="flex-1 px-6 py-2" showsVerticalScrollIndicator={false}>
        <MotiView
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {renderProducts()}
        </MotiView>
        
        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
