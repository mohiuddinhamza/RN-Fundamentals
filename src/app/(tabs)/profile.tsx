import { View, Text, ScrollView, Pressable } from "react-native";
import { User, Info, CaretRight, SignOut } from "phosphor-react-native";

export default function ProfileScreen() {
  return (
    <ScrollView className="flex-1 bg-slate-50">
      {/* Header / User Info */}
      <View className="bg-white px-6 pt-16 pb-8 items-center border-b border-slate-100">
        <View className="w-24 h-24 bg-blue-100 rounded-full items-center justify-center mb-4">
          <User size={48} color="#1E40AF" weight="duotone" />
        </View>
        <Text className="text-2xl font-bold text-slate-900">Mohi Uddin Hamza</Text>
        <Text className="text-slate-500">Software Engineering Student</Text>
      </View>

      <View className="px-4 py-6">
        <Text className="text-sm font-bold text-slate-400 uppercase mb-4 ml-2">Support & Info</Text>
        
        {/* About Section Card */}
        <View className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
          
          {/* You can either put the "About" text directly here... */}
          <View className="p-4 border-b border-slate-50">
            <View className="flex-row items-center gap-3 mb-2">
              <Info size={24} color="#1E40AF" weight="duotone" />
              <Text className="text-lg font-semibold text-slate-900">About the App</Text>
            </View>
            <Text className="text-slate-600 leading-5">
              Bite-Check uses CNN models to help you identify allergens instantly. 
              SmartServe handles your restaurant orders with ease.
            </Text>
          </View>

          {/* ...Or make it a clickable row to a full About page */}
          <Pressable className="flex-row items-center justify-between p-4 active:bg-slate-50">
            <View className="flex-row items-center gap-3">
              <Text className="text-slate-700 font-medium">Terms & Sustainability</Text>
            </View>
            <CaretRight size={20} color="#94a3b8" />
          </Pressable>
        </View>

        {/* Logout / Other Actions */}
        <Pressable className="mt-8 flex-row items-center justify-center gap-2 bg-red-50 p-4 rounded-xl border border-red-100 active:bg-red-100">
          <SignOut size={20} color="#ef4444" weight="bold" />
          <Text className="text-red-500 font-bold">Logout</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}