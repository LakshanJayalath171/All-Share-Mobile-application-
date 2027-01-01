import { Tabs } from "expo-router";
import {
  ArrowLeftRight,
  HouseWifi,
  Laptop,
  Settings,
} from "lucide-react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarLabelPosition: "below-icon",
        animation: "none",
        tabBarActiveTintColor: "#A78BFA",
        tabBarInactiveTintColor: "#64748B",
        tabBarStyle: {
          backgroundColor: "#0F172B",
          borderColor: "#8B5CF6",
          borderWidth: 1,
          paddingTop: 6,
          paddingBottom: 6,
          borderRadius: 16,
          height: 72,
          bottom: 50,
          marginHorizontal: 8,
          marginVertical: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          lineHeight: 16,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarLabel: "Home",
          tabBarIcon: ({ color }) => <HouseWifi color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="devices"
        options={{
          title: "Devices",
          tabBarLabel: "Devices",
          tabBarIcon: ({ color }) => <Laptop color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="transfer"
        options={{
          title: "Transfer",
          tabBarLabel: "Transfer",
          tabBarIcon: ({ color }) => <ArrowLeftRight color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarLabel: "Settings",
          tabBarIcon: ({ color }) => <Settings color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}
