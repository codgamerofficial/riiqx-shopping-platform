import React from "react";
import { Pressable, Text, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

interface MagneticButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
    variant?: "primary" | "secondary";
}

export const MagneticButton = ({ children, onClick, className = "", variant = "primary" }: MagneticButtonProps) => {
    const x = useSharedValue(0);
    const y = useSharedValue(0);

    const gesture = Gesture.Pan()
        .onUpdate((e) => {
            // Simple magnetic effect: move slightly with touch
            x.value = e.translationX * 0.1;
            y.value = e.translationY * 0.1;
        })
        .onEnd(() => {
            x.value = withSpring(0);
            y.value = withSpring(0);
        });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: x.value }, { translateY: y.value }],
    }));

    const baseStyles = "px-8 py-4 rounded-full border border-border items-center justify-center";
    const variantStyles = variant === "primary" ? "bg-white" : "bg-transparent";
    const textStyles = variant === "primary" ? "text-black font-bold uppercase tracking-wider" : "text-white font-bold uppercase tracking-wider";

    return (
        <GestureDetector gesture={gesture}>
            <Animated.View style={animatedStyle}>
                <Pressable onPress={onClick} className={`${baseStyles} ${variantStyles} ${className}`}>
                    {typeof children === 'string' ? <Text className={textStyles}>{children}</Text> : children}
                </Pressable>
            </Animated.View>
        </GestureDetector>
    );
};
