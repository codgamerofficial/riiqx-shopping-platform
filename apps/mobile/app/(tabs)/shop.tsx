import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Shop() {
    return (
        <SafeAreaView className="flex-1 bg-black items-center justify-center">
            <Text className="text-white font-display text-2xl">SHOP</Text>
            <Text className="text-gray-500 mt-2">Product Feed Loading...</Text>
        </SafeAreaView>
    );
}
