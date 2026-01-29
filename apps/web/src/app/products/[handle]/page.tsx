import { createShopifyClient, GET_PRODUCT_QUERY } from "@riiqx/features";
import { AnimatedCard } from "@riiqx/ui";
import { ProductInfo } from "../components/ProductInfo";
import { notFound } from "next/navigation";


async function getProduct(handle: string) {
    const client = createShopifyClient({
        storeDomain: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN!,
        publicAccessToken: process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN!,
    });

    const { data, errors } = await client.request(GET_PRODUCT_QUERY, {
        variables: { handle },
    });

    if (errors || !data.product) {
        console.error(errors);
        return null;
    }

    return data.product;
}

export default async function ProductPage({ params }: { params: { handle: string } }) {
    const product = await getProduct(params.handle);

    if (!product) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-background text-primary pt-24 pb-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto px-6">
                {/* Left: Image Gallery */}
                <div className="flex flex-col gap-4">
                    <AnimatedCard delay={0}>
                        {product.images.nodes[0] && (
                            <div className="aspect-[4/5] w-full bg-surface border border-border overflow-hidden">
                                <img
                                    src={product.images.nodes[0].url}
                                    alt={product.images.nodes[0].altText || product.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        )}
                    </AnimatedCard>
                    {/* Placeholder for more images if array had more */}
                    {product.images.nodes.slice(1).map((img: any, i: number) => (
                        <AnimatedCard key={img.url} delay={0.2 + i * 0.1}>
                            <div className="aspect-[4/5] w-full bg-surface border border-border overflow-hidden">
                                <img
                                    src={img.url}
                                    alt={img.altText || product.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </AnimatedCard>
                    ))}
                </div>

                {/* Right: Product Info (Sticky) */}
                <div className="relative">
                    <div className="sticky top-32">
                        <AnimatedCard delay={0.3}>
                            <h1 className="text-6xl font-display font-bold uppercase tracking-tighter mb-4">{product.title}</h1>
                            <p className="text-2xl font-mono mb-8 opacity-80">
                                {product.priceRange.minVariantPrice.amount} {product.priceRange.minVariantPrice.currencyCode}
                            </p>
                        </AnimatedCard>

                        <AnimatedCard delay={0.4}>
                            <div
                                className="prose prose-invert max-w-none text-secondary mb-12"
                                dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
                            />
                        </AnimatedCard>

                        <AnimatedCard delay={0.5}>
                            <ProductInfo product={product} />
                        </AnimatedCard>
                    </div>
                </div>
            </div>
        </div>
    );
}
