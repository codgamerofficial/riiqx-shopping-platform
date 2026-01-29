import { createStorefrontApiClient } from "@shopify/storefront-api-client";

export const createShopifyClient = ({
    storeDomain,
    publicAccessToken,
}: {
    storeDomain: string;
    publicAccessToken: string;
}) => {
    return createStorefrontApiClient({
        storeDomain,
        apiVersion: "2024-01",
        publicAccessToken,
    });
};
