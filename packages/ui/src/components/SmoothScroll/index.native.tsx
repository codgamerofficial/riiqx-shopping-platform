import { View } from "react-native";
// Mobile doesn't need Lenis, standard ScrollView/FlashList handles it naturally with momentum
export const SmoothScroll = ({ children }: { children: React.ReactNode }) => {
    return <View style={{ flex: 1 }}>{children}</View>;
};
