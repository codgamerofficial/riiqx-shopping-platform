import React from "react";
import { View, Text, Dimensions } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSpring, runOnJS } from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

const { width } = Dimensions.get("window");
const SWIPE_THRESHOLD = width * 0.3;

export const DropReveal = ({ onUnlock }: { onUnlock: () => void }) => {
    const translateX = useSharedValue(0);

    const panGesture = Gesture.Pan()
        .onUpdate((e) => {
            translateX.value = e.translationX;
        })
        .onEnd(() => {
            if (Math.abs(translateX.value) > SWIPE_THRESHOLD) {
                translateX.value = withSpring(Math.sign(translateX.value) * width, {}, () => {
                    runOnJS(onUnlock)();
                });
            } else {
                translateX.value = withSpring(0);
            }
        });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }],
    }));

    return (
        <View className="flex-1 items-center justify-center bg-background absolute inset-0 z-50 px-8">
            <View className="items-center justify-center gap-8">
                <View className="w-48 h-48 border border-primary rotate-45" />
                <Text className="text-secondary text-center uppercase tracking-widest">
                    Swipe to Unlock Drop
                </Text>

                <GestureDetector gesture={panGesture}>
                    <Animated.View style={animatedStyle} className="w-full h-16 bg-surface border border-border rounded-full items-center justify-center mt-12">
                        <View className="w-12 h-12 bg-primary rounded-full absolute left-2" />
                        <Text className="text-secondary font-bold uppercase tracking-widest ml-12">SLIDE</Text>
                    </Animated.View>
                </GestureDetector>
            </View>
        </View>
    );
};
