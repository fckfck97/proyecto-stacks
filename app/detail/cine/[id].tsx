import { SafeAreaView, ScrollView, Text, View, Pressable } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { MotiView } from 'moti';
import { IconArrowLeft, IconShoppingCart, IconClock, IconStar } from '@tabler/icons-react-native';
import { useAuth } from "../../../src/providers/DappProviders";

const MOVIES_DATA: Record<string, any> = {
  '1': { 
    title: 'Inception', 
    price: '10 STX', 
    image: '🎬', 
    category: 'Sci-Fi',
    director: 'Christopher Nolan',
    duration: '2h 28min',
    rating: '8.8/10',
    description: 'Un ladrón que roba secretos corporativos a través del uso de la tecnología de compartir sueños recibe la tarea inversa de plantar una idea en la mente de un CEO.',
    year: '2010'
  },
  '2': { 
    title: 'Interstellar', 
    price: '12 STX', 
    image: '🚀', 
    category: 'Sci-Fi',
    director: 'Christopher Nolan',
    duration: '2h 49min',
    rating: '8.7/10',
    description: 'Un equipo de exploradores viaja a través de un agujero de gusano en el espacio en un intento de asegurar la supervivencia de la humanidad.',
    year: '2014'
  },
  '3': { 
    title: 'The Matrix', 
    price: '8 STX', 
    image: '💊', 
    category: 'Action',
    director: 'Wachowski Sisters',
    duration: '2h 16min',
    rating: '8.7/10',
    description: 'Un hacker descubre que la realidad que conoce es una simulación creada por máquinas para esclavizar a la humanidad.',
    year: '1999'
  },
  '4': { 
    title: 'Avatar', 
    price: '15 STX', 
    image: '🌿', 
    category: 'Adventure',
    director: 'James Cameron',
    duration: '2h 42min',
    rating: '7.9/10',
    description: 'Un marine parapléjico es enviado a la luna Pandora en una misión única, pero se debate entre seguir órdenes y proteger el mundo que siente como su hogar.',
    year: '2009'
  },
};

export default function CineDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { state: auth } = useAuth();
  
  const movie = MOVIES_DATA[id as string];

  if (!movie) {
    return (
      <SafeAreaView className="flex-1 bg-slate-950 items-center justify-center">
        <Text className="text-white">Película no encontrada</Text>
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

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Header */}
      <View className="px-6 py-4 flex-row items-center border-b border-slate-800 mt-12">
        <Pressable onPress={() => router.back()} className="mr-4">
          <IconArrowLeft color="#60a5fa" size={24} />
        </Pressable>
        <Text className="text-white text-xl font-bold">Detalle</Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          className="p-6"
        >
          {/* Hero Image */}
          <View className="bg-gradient-to-br from-blue-600/30 to-blue-900/30 rounded-3xl aspect-video items-center justify-center mb-6 border border-blue-500/20">
            <Text className="text-9xl">{movie.image}</Text>
          </View>

          {/* Title & Price */}
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-1 mr-4">
              <Text className="text-white text-3xl font-bold mb-2">{movie.title}</Text>
              <Text className="text-slate-400 text-sm">{movie.category} • {movie.year}</Text>
            </View>
            <View className="bg-blue-600 px-6 py-3 rounded-2xl">
              <Text className="text-white text-xl font-bold">{movie.price}</Text>
            </View>
          </View>

          {/* Meta Info */}
          <View className="flex-row space-x-4 mb-6">
            <View className="flex-row items-center bg-slate-900/50 px-4 py-2 rounded-xl border border-slate-800">
              <IconClock color="#64748b" size={18} />
              <Text className="text-slate-300 ml-2 text-sm">{movie.duration}</Text>
            </View>
            <View className="flex-row items-center bg-slate-900/50 px-4 py-2 rounded-xl border border-slate-800">
              <IconStar color="#fbbf24" size={18} />
              <Text className="text-slate-300 ml-2 text-sm">{movie.rating}</Text>
            </View>
          </View>

          {/* Director */}
          <View className="mb-6">
            <Text className="text-slate-400 text-sm mb-1">Director</Text>
            <Text className="text-white text-lg font-semibold">{movie.director}</Text>
          </View>

          {/* Description */}
          <View className="mb-6">
            <Text className="text-slate-400 text-sm mb-2">Sinopsis</Text>
            <Text className="text-slate-200 text-base leading-6">{movie.description}</Text>
          </View>

          {/* Buy Button */}
          <Pressable
            onPress={handleBuy}
            className="bg-blue-600 py-4 rounded-2xl flex-row items-center justify-center mb-8"
            style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
          >
            <IconShoppingCart color="#fff" size={24} />
            <Text className="text-white text-lg font-bold ml-3">
              {auth.connected ? 'Comprar Entrada' : 'Conectar Wallet'}
            </Text>
          </Pressable>
        </MotiView>
      </ScrollView>
    </SafeAreaView>
  );
}
