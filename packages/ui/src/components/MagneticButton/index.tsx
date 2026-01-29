"use client";
import React from "react";
import { motion } from "framer-motion";
import { useMagnetic } from "../../hooks/useMagnetic";

interface MagneticButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
    variant?: "primary" | "secondary";
}

export const MagneticButton = ({ children, onClick, className = "", variant = "primary" }: MagneticButtonProps) => {
    const { ref, spring, handleMouseMove, handleMouseLeave } = useMagnetic();

    const baseStyles = "relative px-8 py-4 rounded-full font-bold uppercase tracking-wider overflow-hidden border border-border cursor-pointer";
    const variantStyles = variant === "primary" ? "bg-white text-black" : "bg-transparent text-white";

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: spring.x, y: spring.y }}
            onClick={onClick}
            className={`${baseStyles} ${variantStyles} ${className}`}
        >
            <span className="relative z-10">{children}</span>
        </motion.div>
    );
};
