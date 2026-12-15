
import { NextRequest, NextResponse } from "next/server";
import {
  createRemoteJWKSet,
  jwtVerify,
  SignJWT,
} from "jose";
import { createShopifySession } from "../../../../lib/shopify-session";

type ShopifyOpenIdConfig = {
  issuer: string;
  token_endpoint: string;
  jwks_uri: string;
};

type ShopifyTokenResponse = {
  id_token?: unknown;
  access_token?: unknown;
  expires_in?: unknown;
};

const SHOPIFY_USER_AGENT = "TheEasyEatsClubApp/1.0";

function clearTemporaryCookies(response: NextResponse) {
  response.cookies.delete("eec_oauth_state");
  response.cookies.delete("eec_oauth_verifier");
  response.cookies.delete("eec_oauth_nonce");

  return response;
}

function errorResponse(message: string, status: number) {
  const response = NextResponse.json(
    { error: message },
    { status }
  );

  response.headers.set("Cache-Control", "no-store");

  return clearTemporaryCookies(response);
}

export async function GET(request: NextRequest) {
  const url = new URL(request.url);

  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const error = url.searchParams.get("error");

  const savedState =
    request.cookies.get("eec_oauth_state")?.value;

  const verifier =
    request.cookies.get("eec_oauth_verifier")?.value;

  const savedNonce =
    request.cookies.get("eec_oauth_nonce")?.value;

  const shop = process.env.SHOPIFY_SHOP_DOMAIN;
  const clientId = process.env.SHOPIFY_CUSTOMER_CLIENT_ID;
  const appUrl = process.env.APP_URL;
  const sessionSecret = process.env.EEC_SESSION_SECRET;

  if (error) {
    return errorResponse(
      "Authentication cancelled or denied",
      400
    );
  }

  if (
    !code ||
    !state ||
    !savedState ||
    !savedNonce ||
    !verifier ||
    state !== savedState
  ) {
    return errorResponse(
      "Invalid authentication response",
      400
    );
  }

  if (
    !shop ||
    !clientId ||
    !appUrl ||
    !sessionSecret ||
    !/^[0-9a-fA-F]{64}$/.test(sessionSecret)
  ) {
    return errorResponse(
      "Missing or invalid application configuration",
      500
    );
  }

  try {
    // 1. Load Shopify OpenID configuration.

    const discoveryResponse = await fetch(
      `https://${shop}/.well-known/openid-configuration`,
      {
        method: "GET",
        headers: {
          "User-Agent": SHOPIFY_USER_AGENT,
          Accept: "application/json",
        },
        cache: "no-store",
      }
    );

    if (!discoveryResponse.ok) {
      throw new Error(
        `OpenID discovery failed: HTTP ${discoveryResponse.status}`
      );
    }

    const config =
      (await discoveryResponse.json()) as ShopifyOpenIdConfig;

    const redirectUri = `${appUrl}/api/auth/callback`;

    // 2. Exchange the authorisation code for Shopify tokens.

    const tokenResponse = await fetch(
      config.token_endpoint,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": SHOPIFY_USER_AGENT,
          Accept: "application/json",
        },
        body: new URLSearchParams({
          grant_type: "authorization_code",
          client_id: clientId,
          code,
          redirect_uri: redirectUri,
          code_verifier: verifier,
        }),
        cache: "no-store",
      }
    );

    if (!tokenResponse.ok) {
      throw new Error(
        `Token exchange failed: HTTP ${tokenResponse.status}`
      );
    }

    const tokens =
      (await tokenResponse.json()) as ShopifyTokenResponse;

    if (
      typeof tokens.id_token !== "string" ||
      typeof tokens.access_token !== "string" ||
      typeof tokens.expires_in !== "number" ||
      !Number.isFinite(tokens.expires_in) ||
      tokens.expires_in <= 60
    ) {
      throw new Error(
        "Missing or invalid Shopify tokens"
      );
    }

    // 3. Verify the signed Shopify identity token.

    const JWKS = createRemoteJWKSet(
      new URL(config.jwks_uri),
      {
        headers: {
          "User-Agent": SHOPIFY_USER_AGENT,
          Accept: "application/json",
        },
      }
    );

    const { payload } = await jwtVerify(
      tokens.id_token,
      JWKS,
      {
        issuer: config.issuer,
        audience: clientId,
        algorithms: ["RS256", "ES256"],
      }
    );

    if (payload.nonce !== savedNonce) {
      throw new Error(
        "Invalid authentication nonce"
      );
    }

    if (
      typeof payload.sub !== "string" ||
      !payload.sub
    ) {
      throw new Error(
        "Invalid customer identity"
      );
    }

    // 4. Create the existing app login session.

    const secret = new TextEncoder().encode(
      sessionSecret
    );

    const sessionToken = await new SignJWT({
      authenticated: true,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject(payload.sub)
      .setIssuer("the-easy-eats-club")
      .setAudience("eec-web")
      .setIssuedAt()
      .setExpirationTime("1h")
      .sign(secret);

    // 5. Create the encrypted Shopify API session.

    const shopifySession = await createShopifySession(
      payload.sub,
      tokens.access_token,
      tokens.id_token,
      tokens.expires_in
    );

    // 6. Redirect the customer to the homepage.

    const response = NextResponse.redirect(
      new URL("/", appUrl)
    );

    response.headers.set(
      "Cache-Control",
      "no-store"
    );

    response.cookies.set(
      "eec_session",
      sessionToken,
      {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60,
      }
    );

    response.cookies.set(
      "eec_shopify_session",
      shopifySession.token,
      {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path: "/",
        maxAge: shopifySession.maxAge,
      }
    );

    return clearTemporaryCookies(response);

  } catch (error) {
    console.error(
      "Shopify authentication failed:",
      error instanceof Error
        ? `${error.name}: ${error.message}`
        : String(error)
    );

    return errorResponse(
      "Shopify authentication could not be completed",
      500
    );
  }
}
