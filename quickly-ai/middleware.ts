import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  if (req.nextUrl.protocol === "http:" && process.env.NODE_ENV === "production") {
    return NextResponse.redirect(`https://${req.headers.get("host")}${req.nextUrl.pathname}`, 308);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
