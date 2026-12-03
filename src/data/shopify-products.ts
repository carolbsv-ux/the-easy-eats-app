
export const SHOPIFY_PRODUCTS = {
  "four-weeks": {
    productId: "16228090904901",
    cookbookSlug: "four-weeks",
  },

  christmas: {
    productId: "16296160526661",
    cookbookSlug: "christmas",
  },
} as const;

export function getCookbookFromShopifyProduct(
  productId: string
): string | null {
  const product = Object.values(SHOPIFY_PRODUCTS).find(
    (item) => item.productId === productId
  );

  return product?.cookbookSlug ?? null;
}
