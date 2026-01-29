import { Tabs } from "expo-router";
import { View, Text } from "react-native";

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#000',
                    borderTopColor: '#333',
                    height: 80,
                    paddingBottom: 20,
                    paddingTop: 10
                },
                tabBarActiveTintColor: '#fff',
                tabBarInactiveTintColor: '#666',
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>⚡</Text>
                }}
            />
            <Tabs.Screen
                name="shop"
                options={{
                    title: "Shop",
                    tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>👕</Text>
                }}
            />
        </Tabs>
    );
}
