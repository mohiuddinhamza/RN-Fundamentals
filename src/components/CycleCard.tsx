import { View, Text, Image, Pressable } from 'react-native';
import { Heart, ArrowRight } from 'phosphor-react-native';
import { useRouter } from "expo-router";

// Define the data types for your MERN stack data
interface CycleProps {
  id: string;
  name: string;
  price: string;
  image: string;
  performance: string;
}

export default function CycleCard({ id, name, price, image, performance }: CycleProps) {
  const router = useRouter();

  return (
    <Pressable 
      onPress={() => router.push(`/details/${id}`)}
      className="bg-white rounded-[32px] p-5 mb-6 border border-slate-100 shadow-sm active:scale-95 transition-all"
    >
      <View className="flex-row justify-between">
        <View className="bg-blue-50 px-3 py-1 rounded-full">
          <Text className="text-blue-600 font-bold text-[10px] uppercase">{performance}</Text>
        </View>
        <Heart size={22} color="#94a3b8" />
      </View>

      <Image source={{ uri: image }} className="w-full h-40" resizeMode="contain" />

      <View className="mt-4 flex-row justify-between items-end">
        <View>
          <Text className="text-slate-900 text-lg font-bold">{name}</Text>
          <Text className="text-blue-600 font-extrabold text-xl">{price}</Text>
        </View>
        <View className="bg-slate-900 p-3 rounded-2xl">
          <ArrowRight size={20} color="white" />
        </View>
      </View>
    </Pressable>
  );
}