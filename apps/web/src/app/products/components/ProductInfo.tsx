"use client";
import React, { useState } from "react";
import { MagneticButton } from "@riiqx/ui";
import { useCart as useCartStore } from "@riiqx/features";

import { motion, AnimatePresence } from "framer-motion";

export const ProductInfo = ({ product }: { product: any }) => {
    const { addItem, openCart } = useCartStore();
    const [selectedVariant, setSelectedVariant] = useState(product.variants.nodes[0]);

    const handleAddToCart = () => {
        addItem({
            id: selectedVariant.id,
            variantId: selectedVariant.id,
            quantity: 1,
            title: product.title,
            handle: product.handle,
            image: product.images.nodes[0]?.url,
            price: selectedVariant.price.amount
        });
        openCart();
    };

    return (
        <div className="space-y-8">
            {/* Placeholder for real variant selector */}
            {product.variants.nodes.length > 1 && (
                <div className="flex flex-wrap gap-2">
                    {product.variants.nodes.map((variant: any) => (
                        <button
                            key={variant.id}
                            onClick={() => setSelectedVariant(variant)}
                            className={`px-4 py-2 border rounded-full text-sm uppercase tracking-wider transition-colors ${selectedVariant.id === variant.id
                                ? "bg-primary text-background border-primary"
                                : "bg-transparent text-primary border-border hover:border-primary"
                                }`}
                        >
                            {variant.title}
                        </button>
                    ))}
                </div>
            )}

            <MagneticButton onClick={handleAddToCart} className="w-full bg-white text-black hover:bg-gray-200">
                Add to Cart — {selectedVariant.price.amount} {selectedVariant.price.currencyCode}
            </MagneticButton>

            {/* Accordions Placeholder */}
            <div className="border-t border-border mt-8">
                <Accordion title="Experience & Care">
                    <p className="text-sm text-secondary">Premium heavyweight cotton. Machine wash cold, hang dry to preserve the architectural fit.</p>
                </Accordion>
                <Accordion title="Shipping & Returns">
                    <p className="text-sm text-secondary">Global shipping available. Returns accepted within 14 days of delivery for unworn items.</p>
                </Accordion>
            </div>
        </div>
    );
};

const Accordion = ({ title, children }: { title: string, children: React.ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-border">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center py-4 text-left group">
                <span className="font-display font-medium uppercase tracking-tight">{title}</span>
                <span className="text-xl transition-transform duration-300 group-hover:rotate-90">{isOpen ? "-" : "+"}</span>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="pb-4">{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
