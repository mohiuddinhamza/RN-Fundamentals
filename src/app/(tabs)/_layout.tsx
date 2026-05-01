import {Tabs} from "expo-router";
import { House, Binoculars, UserCircle,} from "phosphor-react-native";
import { View } from "react-native";

export default function TabsLayout(){
    return(
        <Tabs screenOptions={{
            tabBarActiveTintColor: "#2563eb",
            tabBarInactiveTintColor: "#64748b",
            tabBarStyle: {
                backgroundColor:"#ffffff",
                borderTopWidth: 0,
                elevation:0,
                height:60,
                paddingBottom: 10, 
            },
            headerShown: false,
        }}
        >
            <Tabs.Screen
            name="home"
            options={{
                title: "Home",
                tabBarIcon: ({color,size})=> <House size={size} color={color} weight="duotone"/>
            }}

            />
            <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color, size }) => <Binoculars size={size} color={color} weight="duotone" />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => <UserCircle size={size} color={color} weight="duotone" />,
        }}
      />
        </Tabs>
    )
}