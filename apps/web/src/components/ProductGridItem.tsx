"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatedCard, MagneticButton } from "@riiqx/ui";
import { useCart, useWishlist } from "@riiqx/features";

export const ProductGridItem = ({ product, index }: { product: any, index: number }) => {
    const { addItem, openCart } = useCart();
    const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist();
    const isLiked = isInWishlist(product.handle);

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            variantId: product.variants?.nodes[0]?.id || product.id,
            quantity: 1,
            title: product.title,
            handle: product.handle,
            image: product.images.nodes[0]?.url,
            price: product.priceRange.minVariantPrice.amount
        });
        openCart();
    };


    const toggleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isLiked) {
            removeFromWishlist(product.handle);
        } else {
            addToWishlist({
                handle: product.handle,
                title: product.title,
                image: product.images.nodes[0]?.url,
                price: product.priceRange.minVariantPrice.amount + ' ' + product.priceRange.minVariantPrice.currencyCode
            });
        }
    };

    return (
        <AnimatedCard delay={0.3 + index * 0.1}>
            <div className="group relative aspect-[3/4] overflow-hidden bg-surface border border-border">
                <Link href={`/products/${product.handle}`} className="block h-full w-full">
                    {product.images.nodes[0] && (
                        <Image
                            src={product.images.nodes[0].url}
                            alt={product.images.nodes[0].altText || product.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            priority={index < 3}
                        />
                    )}
                </Link>

                {/* Wishlist Button */}
                <button
                    onClick={toggleWishlist}
                    className="absolute top-4 right-4 z-20 text-2xl transition-transform hover:scale-110 active:scale-95"
                >
                    {isLiked ? '♥' : '♡'}
                </button>

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                    <div className="pointer-events-auto">
                        <MagneticButton onClick={handleAddToCart} variant="primary">
                            Add to Cart
                        </MagneticButton>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent pointer-events-none">
                    <h3 className="font-display text-xl font-bold uppercase">{product.title}</h3>
                    <p className="opacity-80">
                        {product.priceRange.minVariantPrice.amount} {product.priceRange.minVariantPrice.currencyCode}
                    </p>
                </div>
            </div>
        </AnimatedCard>
    );
};
