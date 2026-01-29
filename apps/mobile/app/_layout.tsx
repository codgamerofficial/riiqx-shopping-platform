import "../global.css";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { MotionProvider } from "@riiqx/ui/src/components/MotionProvider/index.native";
// Using direct path for now to avoid resolution issues until package is fully built/linked
// Ideally: import { MotionProvider } from "@riiqx/ui";

export default function Layout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <MotionProvider>
                <Stack screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="(tabs)" />
                </Stack>
            </MotionProvider>
        </GestureHandlerRootView>
    );
}
