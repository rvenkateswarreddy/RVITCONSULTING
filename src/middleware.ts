import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isValidLocale } from "./i18n/config";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip internal Next.js paths, API routes, and static files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/assets") ||
    pathname === "/icon.png" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/manifest.webmanifest" ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];

  // Canonicalize explicit /en prefix to clean root URLs
  if (firstSegment === defaultLocale) {
    const rest = segments.slice(1).join("/");
    const url = request.nextUrl.clone();
    url.pathname = rest ? `/${rest}` : "/";
    return NextResponse.redirect(url, 308);
  }

  // If URL already starts with a valid non-default locale (e.g. /fi/services), pass through
  if (firstSegment && isValidLocale(firstSegment)) {
    const response = NextResponse.next();
    response.headers.set("x-rvit-locale", firstSegment);
    return response;
  }

  // Otherwise rewrite internally to /en/... so [locale] routes handle clean English URLs
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${defaultLocale}` : `/${defaultLocale}${pathname}`;
  const response = NextResponse.rewrite(url);
  response.headers.set("x-rvit-locale", defaultLocale);
  return response;
}

export const config = {
  matcher: ["/((?!_next|api|assets|.*\\..*).*)"],
};
