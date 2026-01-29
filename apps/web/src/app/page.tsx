import { MagneticButton, AnimatedCard } from "@riiqx/ui";
import { createShopifyClient, GET_PRODUCTS_QUERY } from "@riiqx/features";
import { ProductGridItem } from "../components/ProductGridItem";

export const dynamic = 'force-dynamic';

async function getProducts() {
  try {
    const client = createShopifyClient({
      storeDomain: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || '',
      publicAccessToken: process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || '',
    });

    const { data, errors } = await client.request(GET_PRODUCTS_QUERY, {
      variables: { first: 3 },
    });

    if (errors) {
      console.error(errors);
      return [];
    }

    return data.products.nodes;
  } catch (error) {
    console.error("Failed to fetch products", error);
    return [];
  }
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-12 bg-background text-primary py-24">
      <AnimatedCard>
        <h1 className="text-9xl font-display font-bold uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-primary to-secondary">
          RIIQX
        </h1>
      </AnimatedCard>

      <AnimatedCard delay={0.2} className="flex gap-4">
        <MagneticButton variant="primary">Shop Drop</MagneticButton>
        <MagneticButton variant="secondary">Manifesto</MagneticButton>
      </AnimatedCard>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl px-8">
        {products.map((product: any, index: number) => (
          <ProductGridItem key={product.id} product={product} index={index} />
        ))}
      </div>
    </div>
  );
}
