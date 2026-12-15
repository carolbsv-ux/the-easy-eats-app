
import { EncryptJWT, jwtDecrypt } from "jose";

type ShopifySession = {
  customerId: string;
  accessToken: string;
  idToken?: string;
};

function getSessionKey(): Uint8Array {
  const secret = process.env.EEC_SESSION_SECRET;

  if (!secret || !/^[0-9a-fA-F]{64}$/.test(secret)) {
    throw new Error("Invalid session secret");
  }

  return new Uint8Array(Buffer.from(secret, "hex"));
}

export async function createShopifySession(
  customerId: string,
  accessToken: string,
  expiresIn: number,
  idToken?: string
): Promise<{ token: string; maxAge: number }> {
  if (!customerId || !accessToken) {
    throw new Error("Missing session data");
  }

  if (!Number.isFinite(expiresIn) || expiresIn <= 0) {
    throw new Error("Invalid access token expiry");
  }

  const maxAge = Math.max(
    1,
    Math.min(Math.floor(expiresIn) - 60, 3600)
  );

  const token = await new EncryptJWT({
    accessToken,
    ...(idToken ? { idToken } : {}),
  })
    .setProtectedHeader({
      alg: "dir",
      enc: "A256GCM",
    })
    .setSubject(customerId)
    .setIssuer("the-easy-eats-club")
    .setAudience("eec-web")
    .setIssuedAt()
    .setExpirationTime(
      Math.floor(Date.now() / 1000) + maxAge
    )
    .encrypt(getSessionKey());

  return { token, maxAge };
}

export async function readShopifySession(
  token: string
): Promise<ShopifySession | null> {
  try {
    const { payload } = await jwtDecrypt(
      token,
      getSessionKey(),
      {
        issuer: "the-easy-eats-club",
        audience: "eec-web",
        keyManagementAlgorithms: ["dir"],
        contentEncryptionAlgorithms: ["A256GCM"],
      }
    );

    if (
      typeof payload.sub !== "string" ||
      typeof payload.accessToken !== "string"
    ) {
      return null;
    }

    return {
      customerId: payload.sub,
      accessToken: payload.accessToken,
      idToken: typeof payload.idToken === "string" ? payload.idToken : undefined,
    };
  } catch {
    return null;
  }
}
