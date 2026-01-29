import { View, Text, ScrollView, Image, ActivityIndicator } from "react-native";
import { useLocalSearchParams, Stack } from "expo-router";
import { useEffect, useState } from "react";
import { createShopifyClient, GET_PRODUCT_QUERY, useCart } from "@riiqx/features";
import { MagneticButton } from "@riiqx/ui/src/components/MagneticButton/index.native";
import { SafeAreaView } from "react-native-safe-area-context";

const STORE_DOMAIN = process.env.EXPO_PUBLIC_SHOPIFY_STORE_DOMAIN || process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || "riiqx-mock.myshopify.com";
const ACCESS_TOKEN = process.env.EXPO_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || "";

export default function ProductDetails() {
    const { handle } = useLocalSearchParams();
    const [product, setProduct] = useState<any>(null);
    const { addItem, openCart } = useCart();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            if (!handle) return;
            try {
                const client = createShopifyClient({
                    storeDomain: STORE_DOMAIN,
                    publicAccessToken: ACCESS_TOKEN
                });
                const { data } = await client.request(GET_PRODUCT_QUERY, { variables: { handle } });
                setProduct(data.product);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [handle]);

    if (loading) return <View className="flex-1 bg-black items-center justify-center"><ActivityIndicator color="#fff" /></View>;
    if (!product) return <View className="flex-1 bg-black items-center justify-center"><Text className="text-white">Product not found</Text></View>;

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            variantId: product.variants.nodes[0]?.id || product.id,
            quantity: 1,
            title: product.title,
            handle: product.handle,
            image: product.images.nodes[0]?.url,
            price: product.priceRange.minVariantPrice.amount
        });
        // We need to implement a mobile-friendly notification or open the cart sheet here.
        // For now, let's just log or assume Cart Sheet will be implemented in next step.
        // openCart(); // This works if CartDrawer is present in Root Layout
    };

    return (
        <SafeAreaView className="flex-1 bg-black" edges={['bottom']}>
            <Stack.Screen options={{
                headerShown: true,
                headerTransparent: true,
                headerTitle: "",
                headerTintColor: "#fff"
            }} />
            <ScrollView>
                {/* Image Gallery (Simplified for now as single image) */}
                <View className="h-[500px] w-full bg-gray-900">
                    <Image
                        source={{ uri: product.images.nodes[0]?.url }}
                        style={{ width: '100%', height: '100%' }}
                        resizeMode="cover"
                    />
                </View>

                <View className="p-6">
                    <Text className="text-white text-3xl font-display font-bold uppercase mb-2">{product.title}</Text>
                    <Text className="text-xl text-gray-400 mb-6 font-mono">
                        {product.priceRange.minVariantPrice.amount} {product.priceRange.minVariantPrice.currencyCode}
                    </Text>

                    <View className="h-[1px] bg-gray-800 w-full mb-6" />

                    <Text className="text-gray-300 leading-6 mb-8">
                        {product.description}
                    </Text>
                </View>
            </ScrollView>

            {/* Sticky Bottom Bar */}
            <View className="absolute bottom-0 left-0 w-full p-6 bg-black/90 border-t border-gray-800 backdrop-blur-md pb-10">
                <MagneticButton onPress={handleAddToCart} variant="primary">
                    ADD TO CART
                </MagneticButton>
            </View>
        </SafeAreaView>
    );
}
