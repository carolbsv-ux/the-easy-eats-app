import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { readShopifySession } from "@/lib/shopify-session";

const headers = { "Cache-Control": "private, no-store" };
const unauth = () => NextResponse.json({ authenticated: false }, { status: 401, headers });

export async function GET(request: NextRequest) {
  const appToken = request.cookies.get("eec_session")?.value;
  const shopToken = request.cookies.get("eec_shopify_session")?.value;
  const secret = process.env.EEC_SESSION_SECRET;
  const shop = process.env.SHOPIFY_SHOP_DOMAIN;
  if (!appToken || !shopToken || !secret || !shop) return unauth();
  try {
    const { payload } = await jwtVerify(appToken, new TextEncoder().encode(secret), {
      issuer: "the-easy-eats-club", audience: "eec-web", algorithms: ["HS256"],
    });
    if (payload.authenticated !== true || typeof payload.sub !== "string") return unauth();
    const session = await readShopifySession(shopToken);
    if (!session || session.customerId !== payload.sub) return unauth();
    const discovery = await fetch(`https://${shop}/.well-known/customer-account-api`, {
      headers: { "User-Agent": "TheEasyEatsClubApp/1.0", Accept: "application/json" }, cache: "no-store",
    });
    if (!discovery.ok) throw new Error("Customer API discovery unavailable");
    const config = await discovery.json() as { graphql_api?: string };
    if (!config.graphql_api) throw new Error("Customer API URL unavailable");
    const endpoint = new URL(config.graphql_api);
    if (endpoint.protocol !== "https:" || !(endpoint.hostname === "shopify.com" || endpoint.hostname.endsWith(".shopify.com") || endpoint.hostname === shop)) throw new Error("Unexpected API URL");
    const response = await fetch(endpoint.toString(), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", "User-Agent": "TheEasyEatsClubApp/1.0", Authorization: session.accessToken },
      body: JSON.stringify({ query: "query AccountProfile { customer { displayName emailAddress { emailAddress } } }" }),
      cache: "no-store",
    });
    if (response.status === 401) return unauth();
    if (!response.ok) throw new Error("Profile request failed");
    const result = await response.json() as { data?: { customer?: { displayName?: string; emailAddress?: { emailAddress?: string } } }; errors?: unknown[] };
    if (result.errors?.length || !result.data?.customer) throw new Error("Profile response invalid");
    return NextResponse.json({ authenticated: true, email: result.data.customer.emailAddress?.emailAddress || null, name: result.data.customer.displayName || null }, { headers });
  } catch {
    // Do not mistake a failed profile lookup for a failed login.
    return NextResponse.json({ authenticated: true, email: null, name: null, profileUnavailable: true }, { headers });
  }
}
