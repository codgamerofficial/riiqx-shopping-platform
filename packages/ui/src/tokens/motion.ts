export const MotionTokens = {
    transition: {
        smooth: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }, // Editorial smooth
        snappy: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }, // Interaction
        spring: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
    easing: {
        smooth: [0.16, 1, 0.3, 1] as const,
        snappy: [0.22, 1, 0.36, 1] as const,
    }
};
