
import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { readShopifySession } from "../../../../lib/shopify-session";

export async function GET(request: NextRequest) {
  function respond(data: object, status = 200) {
    return NextResponse.json(data, {
      status,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const appCookie =
    request.cookies.get("eec_session")?.value;

  const shopifyCookie =
    request.cookies.get("eec_shopify_session")?.value;

  const secret = process.env.EEC_SESSION_SECRET;
  const shop = process.env.SHOPIFY_SHOP_DOMAIN;

  if (!appCookie || !shopifyCookie || !secret || !shop) {
    return respond(
      { success: false, error: "Please sign in again." },
      401
    );
  }

  try {
    // Verify the existing app login.
    const { payload } = await jwtVerify(
      appCookie,
      new TextEncoder().encode(secret),
      {
        issuer: "the-easy-eats-club",
        audience: "eec-web",
        algorithms: ["HS256"],
      }
    );

    if (payload.authenticated !== true || !payload.sub) {
      return respond(
        { success: false, error: "Invalid session." },
        401
      );
    }

    // Decrypt the separate Shopify API session.
    const session = await readShopifySession(shopifyCookie);

    if (!session || session.customerId !== payload.sub) {
      return respond(
        { success: false, error: "Shopify session expired." },
        401
      );
    }

    // Discover the official Customer Account API endpoint.
    const discovery = await fetch(
  `https://${shop}/.well-known/customer-account-api`,
  {
    method: "GET",
    headers: {
      "User-Agent": "TheEasyEatsClubApp/1.0",
      Accept: "application/json",
    },
    cache: "no-store",
  }
);

    if (!discovery.ok) {
      throw new Error("Shopify API discovery failed");
    }

    const config = await discovery.json();

    if (typeof config.graphql_api !== "string") {
      throw new Error("Missing GraphQL endpoint");
    }

    const graphqlUrl = new URL(config.graphql_api);

    if (
      graphqlUrl.protocol !== "https:" ||
      !(
        graphqlUrl.hostname === "shopify.com" ||
        graphqlUrl.hostname.endsWith(".shopify.com") ||
        graphqlUrl.hostname === shop
      )
    ) {
      throw new Error("Unexpected GraphQL endpoint");
    }

    // Read the first 25 orders for this initial test.
    const query = `
      query CustomerCookbookOrders {
        customer {
          orders(first: 25, reverse: true) {
            nodes {
              financialStatus
              cancelledAt
              lineItems(first: 50) {
                nodes {
                  productId
                  quantity
                }
                pageInfo {
                  hasNextPage
                }
              }
            }
            pageInfo {
              hasNextPage
            }
          }
        }
      }
    `;

  
const apiResponse = await fetch(
  graphqlUrl.toString(),
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "TheEasyEatsClubApp/1.0",
      Authorization: session.accessToken,
    },
    body: JSON.stringify({ query }),
    cache: "no-store",
  }
);


    if (!apiResponse.ok) {
      return respond(
        {
          success: false,
          error: "Shopify rejected the order request.",
          shopifyStatus: apiResponse.status,
        },
        502
      );
    }

    const result = await apiResponse.json();

    if (result.errors?.length) {
      return respond(
        {
          success: false,
          error: "Shopify GraphQL query failed.",
          details: result.errors.map(
            (item: { message?: string }) =>
              item.message ?? "Unknown GraphQL error"
          ),
        },
        502
      );
    }

    const orders = result.data?.customer?.orders;

    if (!orders || !Array.isArray(orders.nodes)) {
      throw new Error("Unexpected order response");
    }

    const productIds = new Set<string>();

    let incompleteLineItems = false;

    const orderStatuses: Record<string, number> = {};

    for (const order of orders.nodes) {
      const status = order.financialStatus ?? "UNKNOWN";

      orderStatuses[status] =
        (orderStatuses[status] ?? 0) + 1;

      if (order.cancelledAt) continue;

      if (order.lineItems?.pageInfo?.hasNextPage) {
        incompleteLineItems = true;
      }

      if (!["PAID", "PARTIALLY_REFUNDED"].includes(status)) {
        continue;
      }

      for (const item of order.lineItems?.nodes ?? []) {
        if (typeof item.productId === "string") {
          productIds.add(item.productId.split("/").pop()!);
        }
      }
    }

    const purchasedProducts = [...productIds];

    const fourWeeksId = "16228090904901";
    const christmasId = "16296160526661";

    return respond({
      success: true,
      message: "Shopify order connection works.",
      ordersChecked: orders.nodes.length,
      orderStatuses,
      productsFoundInEligibleOrders: purchasedProducts,
      testMatches: {
        fourWeeks: purchasedProducts.includes(fourWeeksId),
        christmas: purchasedProducts.includes(christmasId),
      },
      moreOrdersExist: Boolean(orders.pageInfo?.hasNextPage),
      incompleteLineItems,
      note: "Diagnostic only. No cookbook access has been granted.",
    });
  } catch (error) {
    console.error(
      "Shopify order diagnostic failed:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return respond(
      {
        success: false,
        error: "Could not verify Shopify orders.",
      },
      500
    );
  }
}
