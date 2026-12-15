import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request: NextRequest) {
  const incoming = new URL(request.url);

  if (
    process.env.APP_URL === "https://app.theeasyeatsclub.com" &&
    incoming.hostname === "the-easy-eats-app.carolbsv.workers.dev"
  ) {
    const target = new URL("https://app.theeasyeatsclub.com");
    target.pathname = incoming.pathname;
    target.search = incoming.search;

    return NextResponse.redirect(target, { status: 307 });
  }

  if (
    incoming.pathname === "/signed-out" ||
    incoming.pathname === "/api/auth/login"
  ) {
    return NextResponse.next();
  }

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
    "/signed-out",
    "/api/auth/login",
  ],
};