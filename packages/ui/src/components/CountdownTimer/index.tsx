"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
        <div className="flex flex-col items-center mx-4">
            <div className="relative overflow-hidden h-24 mb-2">
                <AnimatePresence mode="popLayout">
                    <motion.span
                        key={value}
                        initial={{ y: "100%" }}
                        animate={{ y: "0%" }}
                        exit={{ y: "-100%" }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="block text-8xl font-display font-bold tabular-nums leading-none tracking-tighter"
                    >
                        {String(value).padStart(2, "0")}
                    </motion.span>
                </AnimatePresence>
            </div>
            <span className="text-sm font-mono uppercase tracking-widest opacity-50">{label}</span>
        </div>
    );

    return (
        <div className="flex justify-center items-center text-primary">
            <TimeUnit value={timeLeft.days || 0} label="Days" />
            <span className="text-4xl font-light opacity-30 pb-8">:</span>
            <TimeUnit value={timeLeft.hours || 0} label="Hours" />
            <span className="text-4xl font-light opacity-30 pb-8">:</span>
            <TimeUnit value={timeLeft.minutes || 0} label="Mins" />
            <span className="text-4xl font-light opacity-30 pb-8">:</span>
            <TimeUnit value={timeLeft.seconds || 0} label="Secs" />
        </div>
    );
};
