import { createShopifyClient, GET_PRODUCTS_QUERY } from "@riiqx/features";
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const STORE_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN || "";
const ACCESS_TOKEN = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN || "";

export class SocialAgent {
    async generateDailyContent() {
        console.log("🤖 Social Agent: Starting Daily Content Generation...");

        // 1. Fetch Products
        try {
            const products = await this.fetchNewArrivals();
            if (products.length === 0) {
                console.log("No new products found.");
                return;
            }
            console.log(`Found ${products.length} products to promote.`);
            // 2. Generate Content Ideas
            const ideas = await this.generateIdeas(products.slice(0, 3));

            // 3. Output (For now log, later extend to post)
            console.log("✨ Generated Social Content Ideas:");
            console.log(ideas);

            return ideas;
        } catch (error) {
            console.error("Error in generateDailyContent:", error);
            throw error;
        }
    }


    private async fetchNewArrivals() {
        const client = createShopifyClient({
            storeDomain: STORE_DOMAIN,
            publicAccessToken: ACCESS_TOKEN
        });

        const { data } = await client.request(GET_PRODUCTS_QUERY, { variables: { first: 5 } });
        return data.products.nodes;
    }

    private async generateIdeas(products: any[]) {
        const productDescriptions = products.map(p => `${p.title}: ${p.description}`).join('\n');


        const prompt = `
        You are the social media manager for RIIQX, a cyberpunk streetwear brand.
        Generate 3 high-impact, viral social media post ideas (Instagram Story, TikTok script, Twitter thread) for these products:
        ${productDescriptions}

        Format as JSON.
        `;

        const completion = await openai.chat.completions.create({
            messages: [{ role: "system", content: "You are a specialized marketing AI." }, { role: "user", content: prompt }],
            model: "gpt-4-turbo",
        });

        return completion.choices[0].message.content;
    }
}
