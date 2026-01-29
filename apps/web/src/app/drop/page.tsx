"use client";
import React, { useState } from "react";
import { CountdownTimer, DropReveal, AnimatedCard } from "@riiqx/ui";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function DropPage() {
    const [isUnlocked, setUnlocked] = useState(false);
    const [showCountdown, setShowCountdown] = useState(true);
    const router = useRouter();

    // Set target date to 24 hours from now for demo
    const targetDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

    const handleTimerComplete = () => {
        setShowCountdown(false);
    };

    const handleUnlock = () => {
        setUnlocked(true);
        setTimeout(() => {
            router.push("/");
        }, 1500); // Wait for unlock animation
    };

    return (
        <div className="relative h-screen w-full bg-black overflow-hidden flex flex-col items-center justify-center text-primary">
            <AnimatePresence>
                {!isUnlocked && (
                    <motion.div
                        exit={{ scale: 20, opacity: 0 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="z-10 flex flex-col items-center gap-12"
                    >
                        <div className="text-center">
                            <h1 className="text-[12vw] font-display font-bold leading-none tracking-tighter mix-blend-difference">
                                FUTURE
                            </h1>
                            <h1 className="text-[12vw] font-display font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary opacity-50">
                                ARCHIVE
                            </h1>
                        </div>

                        {showCountdown ? (
                            <AnimatedCard delay={0.5}>
                                <CountdownTimer targetDate={targetDate} onComplete={handleTimerComplete} />
                            </AnimatedCard>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="h-[60vh] w-full"
                            >
                                <DropReveal onUnlock={handleUnlock} />
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {isUnlocked && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-white z-0"
                />
            )}
        </div>
    );
}
