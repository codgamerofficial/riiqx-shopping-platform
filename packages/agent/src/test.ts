
import { SocialAgent } from "./index";
import * as dotenv from "dotenv";
dotenv.config({ path: "../../apps/web/.env.local" }); // Load from web app for convenience


async function test() {
    try {
        console.log("Starting Agent Test...");
        const agent = new SocialAgent();
        await agent.generateDailyContent();
        console.log("Agent Test Complete.");
    } catch (error) {
        console.error("Agent Test Failed:", error);
    }
}

test();

