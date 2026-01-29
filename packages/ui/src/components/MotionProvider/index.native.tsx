import React from "react";
// Reanimated doesn't utilize a provider context in the same way for global transition defaults mostly
export const MotionProvider = ({ children }: { children: React.ReactNode }) => {
    return <>{children}</>;
};
