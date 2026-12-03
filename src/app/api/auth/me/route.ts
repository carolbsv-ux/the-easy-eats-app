
import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function GET(request: NextRequest) {
  const session = request.cookies.get("eec_session")?.value;
  const sessionSecret = process.env.EEC_SESSION_SECRET;

  const headers = {
    "Cache-Control": "no-store",
  };

  if (!session) {
    return NextResponse.json(
      {
        authenticated: false,
        message: "No active session",
      },
      { status: 401, headers }
    );
  }

  if (!sessionSecret || sessionSecret.length < 64) {
    return NextResponse.json(
      {
        error: "Session configuration unavailable",
      },
      { status: 500, headers }
    );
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
      throw new Error("Invalid session");
    }

    return NextResponse.json(
      {
        authenticated: true,
        message: "Your session is active",
      },
      { headers }
    );
  } catch {
    return NextResponse.json(
      {
        authenticated: false,
        message: "Session expired or invalid",
      },
      { status: 401, headers }
    );
  }
}
