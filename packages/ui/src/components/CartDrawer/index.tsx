"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@riiqx/features";
import { MagneticButton } from "../MagneticButton";

export const CartDrawer = () => {
    const { isOpen, items, closeCart, removeItem, updateQuantity } = useCart();

    const total = items.reduce((acc, item) => acc + parseFloat(item.price) * item.quantity, 0);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-black z-50 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: "0%" }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-background border-l border-border z-50 flex flex-col p-6"
                    >
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-display font-bold uppercase tracking-tighter">Cart ({items.length})</h2>
                            <button onClick={closeCart} className="p-2 hover:bg-surface rounded-full transition-colors">
                                ✕
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto space-y-6">
                            {items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-secondary opacity-50">
                                    <p className="uppercase tracking-widest">Your cart is empty</p>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="h-24 w-20 bg-surface border border-border overflow-hidden">
                                            {item.image && <img src={item.image} alt={item.title} className="h-full w-full object-cover" />}
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="font-bold uppercase tracking-tight">{item.title}</h3>
                                                <p className="text-sm text-secondary">{item.price} USD</p>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center gap-3 border border-border px-2 rounded-full">
                                                    <button onClick={() => updateQuantity(item.id, Math.max(0, item.quantity - 1))} className="px-1">-</button>
                                                    <span className="text-sm font-mono">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-1">+</button>
                                                </div>
                                                <button onClick={() => removeItem(item.id)} className="text-xs uppercase underline opacity-50 hover:opacity-100">
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="border-t border-border pt-6 mt-6 space-y-6">
                            <div className="flex justify-between text-xl font-display font-bold uppercase">
                                <span>Total</span>
                                <span>{total.toFixed(2)} USD</span>
                            </div>
                            <MagneticButton
                                className="w-full"
                                onClick={() => {
                                    const storeDomain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || "riiqx-mock.myshopify.com";
                                    const lines = items.map(item => {
                                        const variantId = item.variantId.split('/').pop();
                                        return `${variantId}:${item.quantity}`;
                                    }).join(',');
                                    const url = `https://${storeDomain}/cart/${lines}`;
                                    window.location.href = url;
                                }}
                            >
                                Proceed to Checkout
                            </MagneticButton>

                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
