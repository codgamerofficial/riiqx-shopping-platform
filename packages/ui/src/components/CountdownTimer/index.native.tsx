import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import Animated, { FadeInDown, FadeOutUp, LinearTransition } from "react-native-reanimated";

interface CountdownTimerProps {
    targetDate: string; // ISO string
    onComplete?: () => void;
}

export const CountdownTimer = ({ targetDate, onComplete }: CountdownTimerProps) => {
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    function calculateTimeLeft() {
        const difference = +new Date(targetDate) - +new Date();
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        } else {
            timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }
        return timeLeft as { days: number; hours: number; minutes: number; seconds: number };
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            const newTime = calculateTimeLeft();
            setTimeLeft(newTime);
            if (newTime.days === 0 && newTime.hours === 0 && newTime.minutes === 0 && newTime.seconds === 0 && onComplete) {
                onComplete();
            }
        }, 1000);

        return () => clearTimeout(timer);
    });

    const TimeUnit = ({ value, label }: { value: number; label: string }) => (
        <View className="flex-col items-center mx-2">
            <Animated.View layout={LinearTransition} className="h-20 overflow-hidden mb-1">
                <Animated.Text
                    key={value}
                    entering={FadeInDown.duration(400)}
                    exiting={FadeOutUp.duration(400)}
                    className="text-6xl font-bold text-primary leading-none tracking-tighter"
                >
                    {String(value).padStart(2, "0")}
                </Animated.Text>
            </Animated.View>
            <Text className="text-secondary text-xs uppercase tracking-widest">{label}</Text>
        </View>
    );

    return (
        <View className="flex-row justify-center items-center">
            <TimeUnit value={timeLeft.days || 0} label="Days" />
            <Text className="text-secondary text-2xl pb-6 opacity-30">:</Text>
            <TimeUnit value={timeLeft.hours || 0} label="Hours" />
            <Text className="text-secondary text-2xl pb-6 opacity-30">:</Text>
            <TimeUnit value={timeLeft.minutes || 0} label="Mins" />
            <Text className="text-secondary text-2xl pb-6 opacity-30">:</Text>
            <TimeUnit value={timeLeft.seconds || 0} label="Secs" />
        </View>
    );
};
