import React from "react";
import { View, Text, Modal, Image, ScrollView, Pressable } from "react-native";
import { useCart } from "@riiqx/features";
// import { MagneticButton } from "../MagneticButton"; // Need to ensure button handles onPress properly

export const CartDrawer = () => {
    // Hooks in simple functions or components might not work if 'features' uses react-hooks that rely on a specific React instance. 
    // However, since it is a managed monorepo, it should be fine.
    // NOTE: Zustand usage in React Native requires the store to be created properly.
    const { isOpen, items, closeCart, removeItem, updateQuantity } = useCart();

    const total = items.reduce((acc, item) => acc + parseFloat(item.price) * item.quantity, 0);

    return (
        <Modal visible={isOpen} animationType="slide" transparent>
            <View className="flex-1 bg-black/50 justify-end">
                <View className="h-[90%] bg-background rounded-t-3xl p-6">
                    <View className="flex-row justify-between items-center mb-6">
                        <Text className="text-3xl font-bold uppercase text-primary tracking-tighter">Cart ({items.length})</Text>
                        <Pressable onPress={closeCart} className="p-2">
                            <Text className="text-primary text-xl">✕</Text>
                        </Pressable>
                    </View>

                    <ScrollView className="flex-1">
                        {items.length === 0 ? (
                            <View className="items-center justify-center py-20">
                                <Text className="text-secondary uppercase tracking-widest">Your cart is empty</Text>
                            </View>
                        ) : (
                            items.map((item) => (
                                <View key={item.id} className="flex-row gap-4 mb-6">
                                    <View className="h-24 w-20 bg-surface border border-gray-800 overflow-hidden">
                                        {item.image && <Image source={{ uri: item.image }} className="h-full w-full" resizeMode="cover" />}
                                    </View>
                                    <View className="flex-1 justify-between py-1">
                                        <View>
                                            <Text className="font-bold text-primary uppercase tracking-tight text-lg">{item.title}</Text>
                                            <Text className="text-secondary">{item.price} USD</Text>
                                        </View>
                                        <View className="flex-row justify-between items-center">
                                            <View className="flex-row items-center gap-4 border border-gray-800 px-4 py-1 rounded-full">
                                                <Pressable onPress={() => updateQuantity(item.id, Math.max(0, item.quantity - 1))}>
                                                    <Text className="text-primary text-xl">-</Text>
                                                </Pressable>
                                                <Text className="text-primary font-mono">{item.quantity}</Text>
                                                <Pressable onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                                                    <Text className="text-primary text-xl">+</Text>
                                                </Pressable>
                                            </View>
                                            <Pressable onPress={() => removeItem(item.id)}>
                                                <Text className="text-xs uppercase text-secondary underline">Remove</Text>
                                            </Pressable>
                                        </View>
                                    </View>
                                </View>
                            ))
                        )}
                    </ScrollView>

                    <View className="border-t border-gray-800 pt-6 mt-4 gap-4">
                        <View className="flex-row justify-between">
                            <Text className="text-xl font-bold uppercase text-primary">Total</Text>
                            <Text className="text-xl font-bold uppercase text-primary">{total.toFixed(2)} USD</Text>
                        </View>
                        <Pressable
                            className="w-full bg-white py-4 rounded-full items-center"
                            onPress={() => {
                                // Defaulting to mock domain if not provided, usually passed as prop or env
                                const url = getCheckoutUrl(items, "riiqx-mock.myshopify.com");
                                Linking.openURL(url);
                            }}
                        >
                            <Text className="text-black font-bold uppercase tracking-wider">Proceed to Checkout</Text>
                        </Pressable>

                    </View>
                </View>
            </View>
        </Modal>
    );
};

// Extracted for cleaner component, usually would be in hook
const getCheckoutUrl = (items: any[], storeDomain: string) => {
    // Items map: variantId:quantity
    // variantId from Shopify is "gid://shopify/ProductVariant/12345"
    // We need "12345"
    const lines = items.map(item => {
        const variantId = item.variantId.split('/').pop();
        return `${variantId}:${item.quantity}`;
    }).join(',');

    return `https://${storeDomain}/cart/${lines}`;
};

// We need to inject Linking to open URL, imported from react-native
import { Linking } from 'react-native';
