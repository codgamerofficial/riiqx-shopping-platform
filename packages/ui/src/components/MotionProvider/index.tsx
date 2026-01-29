"use client";
import { MotionConfig } from "framer-motion";

export const MotionProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.8 }}>
            {children}
        </MotionConfig>
    );
};
