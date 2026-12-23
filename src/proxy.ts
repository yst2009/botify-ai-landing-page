import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const CANONICAL_HOST = "www.dextrasolutions.tech";
const OLD_HOST = "botify-agents.vercel.app";

/**
 * Redirect the old vercel.app domain to the canonical domain.
 * Google indexed the old domain first, so the new domain was treated as a
 * duplicate. A permanent redirect tells Google the canonical is the new domain.
 * Preview deployments (*.vercel.app with other names) are not affected.
 */
export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();

  if (host === OLD_HOST) {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = CANONICAL_HOST;
    url.port = "";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
