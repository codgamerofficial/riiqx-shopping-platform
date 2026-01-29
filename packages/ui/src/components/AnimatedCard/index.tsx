"use client";
import React from "react";
import { motion } from "framer-motion";

interface AnimatedCardProps {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}

export const AnimatedCard = ({ children, delay = 0, className = "" }: AnimatedCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
            className={`relative overflow-hidden ${className}`}
        >
            {children}
        </motion.div>
    );
};
