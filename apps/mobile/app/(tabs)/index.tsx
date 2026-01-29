import { View, Text, ScrollView, FlatList, Image, TouchableOpacity } from "react-native";
import { AnimatedCard } from "@riiqx/ui/src/components/AnimatedCard/index.native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import { createShopifyClient, GET_PRODUCTS_QUERY } from "@riiqx/features";
import { Link, useRouter } from "expo-router";

// Helper for env vars in Expo (needs babel-plugin-dotenv or expo-constants usually, 
// but for this monorepo we might need to hardcode or use a specific env loader if process.env isn't polyfilled.
// We'll try process.env first as Metro often replaces it).
const STORE_DOMAIN = process.env.EXPO_PUBLIC_SHOPIFY_STORE_DOMAIN || process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || "riiqx-mock.myshopify.com";
const ACCESS_TOKEN = process.env.EXPO_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || "";

export default function Home() {
    const [products, setProducts] = useState<any[]>([]);
    const router = useRouter();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const client = createShopifyClient({
                    storeDomain: STORE_DOMAIN,
                    publicAccessToken: ACCESS_TOKEN
                });
                const { data } = await client.request(GET_PRODUCTS_QUERY, { variables: { first: 5 } });
                setProducts(data.products.nodes);
            } catch (e) {
                console.error(e);
            }
        };
        fetchProducts();
    }, []);

    const renderItem = ({ item }: { item: any }) => {
        const variantId = item.variants?.nodes[0]?.id;
        return (
            <AnimatedCard className="mr-4 w-64 bg-gray-900 rounded-xl overflow-hidden border border-gray-800">
                <TouchableOpacity onPress={() => router.push(`/product/${item.handle}`)}>
                    <Image
                        source={{ uri: item.images.nodes[0]?.url }}
                        style={{ width: '100%', height: 300 }}
                    />
                    <View className="p-4">
                        <Text className="text-white font-bold text-lg uppercase mb-1">{item.title}</Text>
                        <Text className="text-gray-400">{item.priceRange.minVariantPrice.amount} {item.priceRange.minVariantPrice.currencyCode}</Text>
                    </View>
                </TouchableOpacity>
            </AnimatedCard>
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-black">
            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
                {/* Hero */}
                <View className="h-[400px] items-center justify-center border-b border-gray-800 mb-8">
                    <AnimatedCard>
                        <Text className="text-white text-6xl font-bold font-display uppercase tracking-widest text-center">RIIQX</Text>
                    </AnimatedCard>
                    <View className="mt-4">
                        <Text className="text-gray-400 tracking-widest text-xs uppercase">Mobile Experience</Text>
                    </View>
                </View>

                {/* Categories / Teaser */}
                <View className="pl-6 mb-8">
                    <Text className="text-white text-2xl font-bold mb-6 font-display">LATEST ARRIVALS</Text>
                    <FlatList
                        horizontal
                        data={products}
                        renderItem={renderItem}
                        keyExtractor={item => item.id}
                        showsHorizontalScrollIndicator={false}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

