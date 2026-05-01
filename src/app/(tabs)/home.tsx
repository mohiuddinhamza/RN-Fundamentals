import { View, Text, Image, ScrollView, Pressable } from 'react-native';
import { MotiView } from 'moti';
import { Heart, ArrowRight } from 'phosphor-react-native';
import { useRouter } from 'expo-router';
import { BICYCLE_DATA } from '@/constants/data';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView className="flex-1 bg-slate-50" showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View className="px-6 pt-16 pb-12 bg-slate-900 rounded-b-[40px]">
        <MotiView 
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
        >
          <Text className="text-blue-400 font-bold tracking-widest uppercase mb-2">Pro Series 2026</Text>
          <Text className="text-white text-4xl font-extrabold">Ride the {"\n"}<Text className="text-blue-500">Future.</Text></Text>
        </MotiView>
      </View>

      {/* Featured Card */}
      <View className="px-5 -mt-8">
        <Text className="text-slate-900 text-xl font-bold mb-4 ml-2">Top Performance</Text>
        
        <Pressable onPress={() => router.push(`/details/${BICYCLE_DATA[0].id}`)}>
          <MotiView className="bg-white rounded-[32px] p-5 shadow-sm border border-slate-100 mb-6">
            <View className="flex-row justify-between">
              <View className="bg-blue-50 px-3 py-1 rounded-full">
                <Text className="text-blue-600 font-bold text-xs">Carbon Fiber</Text>
              </View>
              <Heart size={24} color="#64748b" />
            </View>

            <Image source={{ uri: BICYCLE_DATA[0].image }} className="w-full h-48 mt-2" resizeMode="contain" />

            <View className="mt-4 flex-row justify-between items-end">
              <View>
                <Text className="text-2xl font-bold text-slate-900">{BICYCLE_DATA[0].name}</Text>
                <Text className="text-blue-600 text-xl font-extrabold">{BICYCLE_DATA[0].price}</Text>
              </View>
              <View className="bg-slate-900 p-3 rounded-2xl">
                <ArrowRight size={20} color="white" weight="bold" />
              </View>
            </View>
          </MotiView>
        </Pressable>

        <Text className="text-slate-900 text-xl font-bold mb-4 ml-2">Available Collection</Text>
        {/* Map through data to avoid repetition */}
        {BICYCLE_DATA.map((item) => (
            <Pressable 
              key={item.id} 
              onPress={() => router.push(`/details/${item.id}`)}
              className="bg-white p-4 rounded-2xl mb-3 flex-row items-center border border-slate-100"
            >
                <Image source={{uri: item.image}} className="w-20 h-20" resizeMode="contain" />
                <View className="ml-4 flex-1">
                    <Text className="font-bold text-lg">{item.name}</Text>
                    <Text className="text-blue-600 font-semibold">{item.price}</Text>
                </View>
                <ArrowRight size={18} color="#94a3b8" />
            </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}