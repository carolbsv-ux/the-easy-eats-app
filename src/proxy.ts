
import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request: NextRequest) {
  const session = request.cookies.get("eec_session")?.value;
  const sessionSecret = process.env.EEC_SESSION_SECRET;

  async function redirectToLogin() {
    return NextResponse.redirect(
      new URL("/api/auth/login", request.url)
    );
  }

  if (!session || !sessionSecret || sessionSecret.length < 64) {
    return redirectToLogin();
  }

  try {
    const secret = new TextEncoder().encode(sessionSecret);

    const { payload } = await jwtVerify(session, secret, {
      issuer: "the-easy-eats-club",
      audience: "eec-web",
      algorithms: ["HS256"],
    });

    if (
      payload.authenticated !== true ||
      typeof payload.sub !== "string" ||
      !payload.sub
    ) {
      return redirectToLogin();
    }

    return NextResponse.next();
  } catch {
    return redirectToLogin();
  }
}

export const config = {
  matcher: [
    "/",
    "/my-library/:path*",
    "/cookbooks/:path*",
  ],
};
