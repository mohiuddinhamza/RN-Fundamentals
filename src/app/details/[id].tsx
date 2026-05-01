import { View, Text, Image, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Heart, ArrowLeft, ShoppingCart, ShareNetwork } from 'phosphor-react-native';
import { MotiView } from 'moti';
import { BICYCLE_DATA } from '@/constants/data';

export default function CycleDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  // Find the specific bicycle from our data
  const bicycle = BICYCLE_DATA.find(item => item.id === id);

  if (!bicycle) return <View className="flex-1 items-center justify-center"><Text>Bike not found</Text></View>;

  return (
    <View className="flex-1 bg-white">
      {/* Custom Header */}
      <View className="flex-row justify-between px-6 pt-14 pb-4 absolute top-0 left-0 right-0 z-10">
        <Pressable onPress={() => router.back()} className="bg-white/90 p-3 rounded-2xl shadow-sm">
          <ArrowLeft size={24} color="#0f172a" weight="bold" />
        </Pressable>
        <Pressable className="bg-white/90 p-3 rounded-2xl shadow-sm">
          <Heart size={24} color="#ef4444" weight="fill" />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="bg-slate-100 h-[400px] items-center justify-center pt-10">
          <MotiView from={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
            <Image source={{ uri: bicycle.image }} className="w-80 h-80" resizeMode="contain" />
          </MotiView>
        </View>

        <View className="px-8 pt-10 pb-32 -mt-10 bg-white rounded-t-[40px]">
          <Text className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-2">{bicycle.performance}</Text>
          <Text className="text-4xl font-extrabold text-slate-900 mb-2">{bicycle.name}</Text>
          <Text className="text-blue-600 text-3xl font-bold mb-6">{bicycle.price}</Text>
          <Text className="text-slate-500 leading-6 mb-8">{bicycle.description}</Text>

          {/* Specs Grid */}
          <View className="flex-row justify-around bg-slate-50 p-6 rounded-3xl border border-slate-100">
            <SpecItem label="Weight" value={bicycle.weight} />
            <View className="w-[1px] bg-slate-200" />
            <SpecItem label="Gears" value={bicycle.gears} />
            <View className="w-[1px] bg-slate-200" />
            <SpecItem label="Rating" value="4.9/5" />
          </View>
        </View>
      </ScrollView>

      {/* Floating Action Bar */}
      <View className="absolute bottom-8 left-8 right-8">
        <Pressable className="bg-slate-900 h-16 rounded-3xl flex-row items-center justify-center shadow-xl active:scale-95">
          <ShoppingCart size={24} color="white" weight="bold" />
          <Text className="text-white text-lg font-bold ml-3">Add to Cart</Text>
        </Pressable>
      </View>
    </View>
  );
}

// Small helper component for the grid
const SpecItem = ({ label, value }: { label: string, value: string }) => (
  <View className="items-center">
    <Text className="text-slate-400 text-[10px] font-bold uppercase mb-1">{label}</Text>
    <Text className="text-base font-bold text-slate-900">{value}</Text>
  </View>
);