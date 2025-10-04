import { SafeAreaView, ScrollView, Text, View, Pressable } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { MotiView } from 'moti';
import { IconArrowLeft, IconShoppingCart, IconClock, IconFlame, IconMapPin } from '@tabler/icons-react-native';
import { useAuth } from "../../../src/providers/DappProviders";

const FOOD_DATA: Record<string, any> = {
  '1': { 
    title: 'Pizza Margherita', 
    price: '5 STX', 
    image: '🍕', 
    restaurant: 'Italiano',
    deliveryTime: '25-35 min',
    spicy: false,
    location: 'Centro, Ciudad',
    ingredients: ['Tomate San Marzano', 'Mozzarella Fresca', 'Albahaca', 'Aceite de Oliva'],
    description: 'Pizza tradicional napolitana con ingredientes frescos de primera calidad. Masa artesanal fermentada 48 horas.',
    rating: '4.8/5'
  },
  '2': { 
    title: 'Sushi Combo', 
    price: '8 STX', 
    image: '🍣', 
    restaurant: 'Tokyo Kitchen',
    deliveryTime: '30-40 min',
    spicy: true,
    location: 'Zona Rosa',
    ingredients: ['Salmón Fresco', 'Atún', 'Aguacate', 'Arroz Japonés', 'Alga Nori'],
    description: 'Selección premium de sushi y sashimi preparado por chef japonés certificado. Incluye 16 piezas variadas.',
    rating: '4.9/5'
  },
  '3': { 
    title: 'Burger Deluxe', 
    price: '6 STX', 
    image: '🍔', 
    restaurant: 'Grill House',
    deliveryTime: '20-30 min',
    spicy: false,
    location: 'Norte, Ciudad',
    ingredients: ['Carne Angus 200g', 'Queso Cheddar', 'Tocino Ahumado', 'Cebolla Caramelizada', 'Pan Brioche'],
    description: 'Hamburguesa gourmet con carne premium 100% Angus. Incluye papas fritas artesanales y salsa especial.',
    rating: '4.7/5'
  },
  '4': { 
    title: 'Pasta Carbonara', 
    price: '7 STX', 
    image: '🍝', 
    restaurant: 'Italiano',
    deliveryTime: '25-35 min',
    spicy: false,
    location: 'Centro, Ciudad',
    ingredients: ['Pasta Fresca', 'Guanciale', 'Huevo', 'Pecorino Romano', 'Pimienta Negra'],
    description: 'Auténtica carbonara romana con receta tradicional. Pasta hecha en casa diariamente.',
    rating: '4.8/5'
  },
};

export default function ComidaDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { state: auth } = useAuth();
  
  const food = FOOD_DATA[id as string];

  if (!food) {
    return (
      <SafeAreaView className="flex-1 bg-slate-950 items-center justify-center">
        <Text className="text-white">Comida no encontrada</Text>
      </SafeAreaView>
    );
  }

  const handleOrder = () => {
    if (!auth.connected) {
      alert('Por favor conecta tu wallet primero');
      return;
    }
    // TODO: Implementar orden con contrato Clarity
    alert('Orden pendiente de implementación con smart contract');
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Header */}
      <View className="px-6 py-4 flex-row items-center border-b border-slate-800 mt-12">
        <Pressable onPress={() => router.back()} className="mr-4">
          <IconArrowLeft color="#60a5fa" size={24} />
        </Pressable>
        <Text className="text-white text-xl font-bold">Detalle del Platillo</Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          className="p-6"
        >
          {/* Hero Image */}
          <View className="bg-gradient-to-br from-blue-600/30 to-cyan-900/30 rounded-3xl aspect-video items-center justify-center mb-6 border border-blue-500/20">
            <Text className="text-9xl">{food.image}</Text>
          </View>

          {/* Title & Price */}
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-1 mr-4">
              <Text className="text-white text-3xl font-bold mb-2">{food.title}</Text>
              <Text className="text-slate-400 text-sm">{food.restaurant}</Text>
            </View>
            <View className="bg-blue-600 px-6 py-3 rounded-2xl">
              <Text className="text-white text-xl font-bold">{food.price}</Text>
            </View>
          </View>

          {/* Meta Info */}
          <View className="flex-row flex-wrap gap-3 mb-6">
            <View className="flex-row items-center bg-slate-900/50 px-4 py-2 rounded-xl border border-slate-800">
              <IconClock color="#64748b" size={18} />
              <Text className="text-slate-300 ml-2 text-sm">{food.deliveryTime}</Text>
            </View>
            <View className="flex-row items-center bg-slate-900/50 px-4 py-2 rounded-xl border border-slate-800">
              <IconMapPin color="#64748b" size={18} />
              <Text className="text-slate-300 ml-2 text-sm">{food.location}</Text>
            </View>
            {food.spicy && (
              <View className="flex-row items-center bg-red-900/30 px-4 py-2 rounded-xl border border-red-500/30">
                <IconFlame color="#ef4444" size={18} />
                <Text className="text-red-400 ml-2 text-sm font-semibold">Picante</Text>
              </View>
            )}
          </View>

          {/* Description */}
          <View className="mb-6">
            <Text className="text-slate-400 text-sm mb-2">Descripción</Text>
            <Text className="text-slate-200 text-base leading-6">{food.description}</Text>
          </View>

          {/* Ingredients */}
          <View className="mb-6">
            <Text className="text-slate-400 text-sm mb-3">Ingredientes</Text>
            <View className="bg-slate-900/50 rounded-2xl p-4 border border-slate-800">
              {food.ingredients.map((ingredient: string, idx: number) => (
                <View key={idx} className="flex-row items-center mb-2 last:mb-0">
                  <View className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                  <Text className="text-slate-200 text-sm">{ingredient}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Rating */}
          <View className="mb-6">
            <Text className="text-slate-400 text-sm mb-1">Calificación</Text>
            <Text className="text-white text-lg font-semibold">⭐️ {food.rating}</Text>
          </View>

          {/* Order Button */}
          <Pressable
            onPress={handleOrder}
            className="bg-blue-600 py-4 rounded-2xl flex-row items-center justify-center mb-8"
            style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
          >
            <IconShoppingCart color="#fff" size={24} />
            <Text className="text-white text-lg font-bold ml-3">
              {auth.connected ? 'Ordenar Ahora' : 'Conectar Wallet'}
            </Text>
          </Pressable>
        </MotiView>
      </ScrollView>
    </SafeAreaView>
  );
}
