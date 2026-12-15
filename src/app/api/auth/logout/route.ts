import { NextRequest, NextResponse } from "next/server";
import { readShopifySession } from "@/lib/shopify-session";

export async function POST(request: NextRequest) {
  const appUrl = process.env.APP_URL;
  const shop = process.env.SHOPIFY_SHOP_DOMAIN;
  const base = appUrl ? new URL(appUrl) : new URL(request.url);
  // Protect POST against cross-site form submission.
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  }
  let destination: URL = new URL("/api/auth/login", base);
  const sessionCookie = request.cookies.get("eec_shopify_session")?.value;
  if (sessionCookie && shop && appUrl) {
    try {
      const session = await readShopifySession(sessionCookie);
      if (session?.idToken) {
        const res = await fetch(`https://${shop}/.well-known/openid-configuration`, {
          headers: { "User-Agent": "TheEasyEatsClubApp/1.0", Accept: "application/json" }, cache: "no-store",
        });
        if (res.ok) {
          const config = await res.json() as { end_session_endpoint?: string };
          if (config.end_session_endpoint) {
            const endpoint = new URL(config.end_session_endpoint);
            if (endpoint.protocol === "https:" && (endpoint.hostname === shop || endpoint.hostname === "shopify.com" || endpoint.hostname.endsWith(".shopify.com"))) {
              endpoint.searchParams.set("id_token_hint", session.idToken);
              endpoint.searchParams.set("post_logout_redirect_uri", new URL("/", base).toString());
              destination = endpoint;
            }
          }
        }
      }
    } catch { /* Local logout is still performed. */ }
  }
  const response = NextResponse.redirect(destination, 303);
  response.headers.set("Cache-Control", "no-store");
  for (const name of ["eec_session", "eec_shopify_session", "eec_oauth_state", "eec_oauth_verifier", "eec_oauth_nonce"]) {
    response.cookies.set(name, "", { path: "/", expires: new Date(0), httpOnly: true, secure: true, sameSite: "lax" });
  }
  return response;
}