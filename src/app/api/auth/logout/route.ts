import { NextRequest, NextResponse } from "next/server";
import { readShopifySession } from "@/lib/shopify-session";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin !== new URL(process.env.APP_URL || request.url).origin) {
    return new NextResponse("Invalid request origin", { status: 403 });
  }

  const appUrl = process.env.APP_URL;
  const destination = appUrl ? new URL("/signed-out", appUrl) : new URL("/signed-out", request.url);
  const sessionCookie = request.cookies.get("eec_shopify_session")?.value;
  const oldSession = sessionCookie ? await readShopifySession(sessionCookie) : null;

  // Local logout is immediate; Shopify logout requires a verified ID token and a
  // Shopify-registered post-logout URL (the app origin, already used for login).
  let target = destination;
  if (oldSession?.idToken && appUrl && process.env.SHOPIFY_SHOP_DOMAIN) {
    try {
      const discovery = await fetch(`https://${process.env.SHOPIFY_SHOP_DOMAIN}/.well-known/openid-configuration`, {
        headers: { "User-Agent": "TheEasyEatsClubApp/1.0", Accept: "application/json" }, cache: "no-store",
      });
      if (discovery.ok) {
        const config = await discovery.json() as { end_session_endpoint?: string };
        if (config.end_session_endpoint) {
          const logout = new URL(config.end_session_endpoint);
          const shop = process.env.SHOPIFY_SHOP_DOMAIN;
          if (logout.protocol === "https:" && (logout.hostname === shop || logout.hostname === "shopify.com" || logout.hostname.endsWith(".shopify.com"))) {
            logout.searchParams.set("id_token_hint", oldSession.idToken);
            // Shopify has the app URL as its configured logout destination.
            // The browser will return to the app after the Shopify session ends.
            logout.searchParams.set("post_logout_redirect_uri", destination.toString());
            target = logout;
          }
        }
      }
    } catch { /* Local logout still works if Shopify is unavailable. */ }
  }

  const response = NextResponse.redirect(target, { status: 303 });
  for (const name of ["eec_session", "eec_shopify_session", "eec_oauth_state", "eec_oauth_verifier", "eec_oauth_nonce"]) {
    response.cookies.set(name, "", { path: "/", httpOnly: true, secure: true, sameSite: "lax", maxAge: 0 });
  }
  response.headers.set("Cache-Control", "no-store");
  return response;
}
