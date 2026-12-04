
import "server-only";

import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { redirect } from "next/navigation";
import { readShopifySession } from "./shopify-session";
import { SHOPIFY_PRODUCTS } from "@/data/shopify-products";

type CookbookId = keyof typeof SHOPIFY_PRODUCTS;

type Order = {
  financialStatus: string | null;
  cancelledAt: string | null;
  lineItems: {
    nodes: Array<{
      productId: string | null;
    }>;
    pageInfo: {
      hasNextPage: boolean;
    };
  };
};

type OrdersResult = {
  data?: {
    customer?: {
      orders?: {
        nodes: Order[];
        pageInfo: {
          hasNextPage: boolean;
          endCursor: string | null;
        };
      };
    };
  };
  errors?: Array<{
    message: string;
  }>;
};

const SHOPIFY_USER_AGENT = "TheEasyEatsClubApp/1.0";

export async function hasCookbookAccess(
  cookbookId: CookbookId
): Promise<boolean> {
  const cookieStore = await cookies();

  const appToken = cookieStore.get(
    "eec_session"
  )?.value;

  const shopifyToken = cookieStore.get(
    "eec_shopify_session"
  )?.value;

  const secret = process.env.EEC_SESSION_SECRET;
  const shop = process.env.SHOPIFY_SHOP_DOMAIN;

  if (
    !appToken ||
    !shopifyToken ||
    !secret ||
    !shop
  ) {
    redirect("/api/auth/login");
  }

  let customerId: string;

  try {
    const { payload } = await jwtVerify(
      appToken,
      new TextEncoder().encode(secret),
      {
        issuer: "the-easy-eats-club",
        audience: "eec-web",
        algorithms: ["HS256"],
      }
    );

    if (
      payload.authenticated !== true ||
      typeof payload.sub !== "string"
    ) {
      redirect("/api/auth/login");
    }

    customerId = payload.sub;
  } catch (error) {
    if (
      error instanceof Error &&
      "digest" in error &&
      String(error.digest).startsWith(
        "NEXT_REDIRECT"
      )
    ) {
      throw error;
    }

    redirect("/api/auth/login");
  }

  const session = await readShopifySession(
    shopifyToken
  );

  if (
    !session ||
    session.customerId !== customerId
  ) {
    redirect("/api/auth/login");
  }

  // Retrieve the Shopify Customer Account API endpoint.

  const discovery = await fetch(
    `https://${shop}/.well-known/customer-account-api`,
    {
      method: "GET",
      headers: {
        "User-Agent": SHOPIFY_USER_AGENT,
        Accept: "application/json",
      },
      cache: "no-store",
    }
  );

  if (!discovery.ok) {
    throw new Error(
      `Shopify API discovery failed: HTTP ${discovery.status}`
    );
  }

  const config = await discovery.json();

  if (typeof config.graphql_api !== "string") {
    throw new Error(
      "Missing Shopify API endpoint."
    );
  }

  const endpoint = new URL(config.graphql_api);

  // Only allow HTTPS Shopify endpoints.

  if (
    endpoint.protocol !== "https:" ||
    !(
      endpoint.hostname === "shopify.com" ||
      endpoint.hostname.endsWith(".shopify.com") ||
      endpoint.hostname === shop
    )
  ) {
    throw new Error(
      "Invalid Shopify API endpoint."
    );
  }

  const expectedProductId =
    SHOPIFY_PRODUCTS[cookbookId].productId;

  const query = `
    query CookbookAccessOrders($cursor: String) {
      customer {
        orders(first: 100, after: $cursor, reverse: true) {
          nodes {
            financialStatus
            cancelledAt
            lineItems(first: 100) {
              nodes {
                productId
              }
              pageInfo {
                hasNextPage
              }
            }
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    }
  `;

  let cursor: string | null = null;

  // Verify paid orders on the server.
  // Never grant access from incomplete or
  // unverified information.

  for (let page = 0; page < 20; page++) {
    const response = await fetch(
      endpoint.toString(),
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "User-Agent": SHOPIFY_USER_AGENT,
          Authorization: session.accessToken,
        },
        body: JSON.stringify({
          query,
          variables: {
            cursor,
          },
        }),
        cache: "no-store",
      }
    );

    if (response.status === 401) {
      redirect("/api/auth/login");
    }

    if (!response.ok) {
      throw new Error(
        `Shopify order request failed: HTTP ${response.status}`
      );
    }

    const result =
      (await response.json()) as OrdersResult;

    if (result.errors?.length) {
      console.error(
        "Shopify cookbook access GraphQL error:",
        result.errors.map((item) => item.message)
      );

      throw new Error(
        "Shopify returned a query error."
      );
    }

    const orders = result.data?.customer?.orders;

    if (
      !orders ||
      !Array.isArray(orders.nodes)
    ) {
      throw new Error(
        "Invalid Shopify order response."
      );
    }

    for (const order of orders.nodes) {
      if (
        order.cancelledAt ||
        order.financialStatus !== "PAID"
      ) {
        continue;
      }

      if (
        !order.lineItems ||
        !Array.isArray(order.lineItems.nodes)
      ) {
        throw new Error(
          "Incomplete Shopify line items."
        );
      }

      if (order.lineItems.pageInfo?.hasNextPage) {
        throw new Error(
          "An order contains more items than checked."
        );
      }

      for (const item of order.lineItems.nodes) {
        const productId =
          item.productId?.split("/").pop();

        if (productId === expectedProductId) {
          return true;
        }
      }
    }

    if (!orders.pageInfo.hasNextPage) {
      return false;
    }

    if (
      !orders.pageInfo.endCursor ||
      orders.pageInfo.endCursor === cursor
    ) {
      throw new Error(
        "Incomplete Shopify order history."
      );
    }

    cursor = orders.pageInfo.endCursor;
  }

  throw new Error(
    "Order history exceeds the verification limit."
  );
}
