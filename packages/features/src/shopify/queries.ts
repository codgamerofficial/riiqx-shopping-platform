export const PRODUCT_FRAGMENT = `
  fragment ProductFragment on Product {
    id
    title
    handle
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    images(first: 1) {
      nodes {
        url
        altText
        width
        height
      }
    }
    variants(first: 1) {
      nodes {
        id
      }
    }

  }
`;

export const GET_PRODUCTS_QUERY = `
  ${PRODUCT_FRAGMENT}
  query getProducts($first: Int!) {
    products(first: $first) {
      nodes {
        ...ProductFragment
      }
    }
  }
`;

export const GET_COLLECTIONS_QUERY = `
  query getCollections($first: Int!) {
    collections(first: $first) {
      nodes {
        id
        title
        handle
      }
    }
  }
`;

export const GET_PRODUCT_QUERY = `
  ${PRODUCT_FRAGMENT}
  query getProduct($handle: String!) {
    product(handle: $handle) {
      ...ProductFragment
      descriptionHtml
      variants(first: 10) {
        nodes {
          id
          title
          price {
            amount
            currencyCode
          }
        }
      }
    }
  }
`;

