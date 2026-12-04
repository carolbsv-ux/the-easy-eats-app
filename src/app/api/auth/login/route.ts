
import { NextResponse } from "next/server";
import { randomBytes, createHash } from "node:crypto";



export async function GET() {
  const shop = process.env.SHOPIFY_SHOP_DOMAIN;
  const clientId = process.env.SHOPIFY_CUSTOMER_CLIENT_ID;
  const appUrl = process.env.APP_URL;

  if (!shop || !clientId || !appUrl) {
    return NextResponse.json(
      { error: "Missing Shopify configuration" },
      { status: 500 }
    );
  }

  try {
    const discoveryResponse = await fetch(
  `https://${shop}/.well-known/openid-configuration`,
  {
    method: "GET",
    headers: {
      "User-Agent": "TheEasyEatsClubApp/1.0",
      Accept: "application/json",
    },
    cache: "no-store",
  }
);

   if (!discoveryResponse.ok) {
  throw new Error(
    `Shopify discovery failed: HTTP ${discoveryResponse.status}`
  );
}

    const config = await discoveryResponse.json();

    const state = randomBytes(32).toString("hex");
    const nonce = randomBytes(32).toString("hex");

    const verifier = randomBytes(32).toString("base64url");

    const challenge = createHash("sha256")
      .update(verifier)
      .digest("base64url");

    const redirectUri = `${appUrl}/api/auth/callback`;

    const authUrl = new URL(config.authorization_endpoint);

    authUrl.searchParams.set("client_id", clientId);
    authUrl.searchParams.set("response_type", "code");
    authUrl.searchParams.set("redirect_uri", redirectUri);
    authUrl.searchParams.set(
      "scope",
      "openid email customer-account-api:full"
    );
    authUrl.searchParams.set("state", state);
    authUrl.searchParams.set("nonce", nonce);
    authUrl.searchParams.set("code_challenge", challenge);
    authUrl.searchParams.set("code_challenge_method", "S256");
    authUrl.searchParams.set("locale", "en-GB");
    authUrl.searchParams.set("region_country", "GB");

    const response = NextResponse.redirect(authUrl);

    const cookieOptions = {
      httpOnly: true,
      secure: true,
      sameSite: "lax" as const,
      path: "/",
      maxAge: 600,
    };

    response.cookies.set(
      "eec_oauth_state",
      state,
      cookieOptions
    );

    response.cookies.set(
      "eec_oauth_verifier",
      verifier,
      cookieOptions
    );

    response.cookies.set(
      "eec_oauth_nonce",
      nonce,
      cookieOptions
    );

    return response;

  } catch (error) {
    console.error(
  "Shopify login error detail:",
  error instanceof Error
    ? `${error.name}: ${error.message}`
    : String(error)
);

    return NextResponse.json(
      { error: "Unable to start login" },
      { status: 500 }
    );
  }
}
