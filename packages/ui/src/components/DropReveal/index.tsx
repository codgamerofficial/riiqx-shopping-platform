"use client";
import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";

function RotatingBox({ onReveal }: { onReveal: () => void }) {
    const meshRef = useRef<any>(null);
    const [hovered, setHover] = useState(false);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.2;
            meshRef.current.rotation.y += delta * 0.5;
        }
    });

    return (
        <mesh
            ref={meshRef}
            onPointerOver={() => setHover(true)}
            onPointerOut={() => setHover(false)}
            onClick={onReveal}
            scale={hovered ? 1.2 : 1}
        >
            <boxGeometry args={[2.5, 2.5, 2.5]} />
            <meshStandardMaterial color={hovered ? "#FF2E2E" : "black"} wireframe />
        </mesh>
    );
}

export const DropReveal = ({ onUnlock }: { onUnlock: () => void }) => {
    return (
        <div className="absolute inset-0 z-50 bg-background flex flex-col items-center justify-center">
            <div className="h-[50vh] w-full">
                <Canvas>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} />
                    <RotatingBox onReveal={onUnlock} />
                </Canvas>
            </div>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
                className="text-secondary uppercase tracking-widest mt-8"
            >
                Tap Cube to Unlock Drop
            </motion.p>
        </div>
    );
};
