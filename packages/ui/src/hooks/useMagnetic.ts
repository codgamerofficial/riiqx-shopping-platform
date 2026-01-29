"use client";
import { useRef } from "react";

import { useMotionValue, useSpring } from "framer-motion";

export function useMagnetic(stiffness = 150, damping = 15) {
    const ref = useRef<HTMLDivElement>(null);
    const position = { x: useMotionValue(0), y: useMotionValue(0) };

    const springOptions = { stiffness, damping, mass: 0.1 };
    const spring = {
        x: useSpring(position.x, springOptions),
        y: useSpring(position.y, springOptions),
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current!.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        position.x.set(middleX * 0.2); // Factor to control magnetic pull strength
        position.y.set(middleY * 0.2);
    };

    const handleMouseLeave = () => {
        position.x.set(0);
        position.y.set(0);
    };

    return { ref, spring, handleMouseMove, handleMouseLeave };
}
