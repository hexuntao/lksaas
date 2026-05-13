import { NextResponse, type NextRequest } from "next/server";

import {
  AdminRoutePrefixes,
  AuthRoutePrefixes,
  LocaleRoutes,
  ProtectedRoutePrefixes,
  Routes,
  type AppLocale,
  withLocale,
  withLocalePath,
} from "@/routes";

const PUBLIC_FILE_PATTERN = /\/[^/]+\.[^/]+$/;
const SESSION_COOKIE_NAMES = [
  "better-auth.session_token",
  "__Secure-better-auth.session_token",
  "lk_session",
] as const;
const ROLE_COOKIE_NAME = "lk_role";

function isSupportedLocale(locale: string): locale is AppLocale {
  return LocaleRoutes.Locales.includes(locale as AppLocale);
}

function getPathLocale(pathname: string) {
  const segment = pathname.split("/")[1] ?? "";

  return isSupportedLocale(segment) ? segment : null;
}

function getPathWithoutLocale(pathname: string, locale: AppLocale | null) {
  if (!locale) return pathname || Routes.Home;

  const pathWithoutLocale = pathname.replace(`/${locale}`, "") || Routes.Home;

  return pathWithoutLocale;
}

function getPreferredLocale(request: NextRequest): AppLocale {
  const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;

  if (cookieLocale && isSupportedLocale(cookieLocale)) return cookieLocale;

  const acceptLanguage = request.headers.get("accept-language") ?? "";
  const preferredLocale = LocaleRoutes.Locales.find((locale) =>
    acceptLanguage.toLowerCase().includes(locale),
  );

  return preferredLocale ?? LocaleRoutes.DefaultLocale;
}

function isBypassPath(pathname: string) {
  return (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/manifest.webmanifest" ||
    pathname === "/manifest.json" ||
    PUBLIC_FILE_PATTERN.test(pathname)
  );
}

function hasSessionCookie(request: NextRequest) {
  return SESSION_COOKIE_NAMES.some((cookieName) =>
    request.cookies.has(cookieName),
  );
}

function hasKnownNonAdminRole(request: NextRequest) {
  const role = request.cookies.get(ROLE_COOKIE_NAME)?.value;

  return Boolean(role && role !== "admin");
}

function startsWithAnyRoute(pathname: string, prefixes: readonly string[]) {
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function buildRedirectUrl(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;

  return url;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isBypassPath(pathname)) return NextResponse.next();

  const pathLocale = getPathLocale(pathname);
  const pathnameWithoutLocale = getPathWithoutLocale(pathname, pathLocale);
  const preferredLocale = pathLocale ?? getPreferredLocale(request);
  const hasSession = hasSessionCookie(request);
  const isAuthRoute = startsWithAnyRoute(
    pathnameWithoutLocale,
    AuthRoutePrefixes,
  );

  if (!pathLocale && !isAuthRoute) {
    return NextResponse.redirect(
      buildRedirectUrl(
        request,
        withLocalePath(preferredLocale, pathnameWithoutLocale),
      ),
    );
  }

  if (isAuthRoute && hasSession) {
    return NextResponse.redirect(
      buildRedirectUrl(request, withLocale(preferredLocale, Routes.Dashboard)),
    );
  }

  const isProtectedRoute = startsWithAnyRoute(
    pathnameWithoutLocale,
    ProtectedRoutePrefixes,
  );
  const isAdminRoute = startsWithAnyRoute(
    pathnameWithoutLocale,
    AdminRoutePrefixes,
  );

  if ((isProtectedRoute || isAdminRoute) && !hasSession) {
    const signInUrl = buildRedirectUrl(request, Routes.SignIn);
    signInUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);

    return NextResponse.redirect(signInUrl);
  }

  // middleware 只能读取轻量 cookie；后台页面和 action 会继续用 Better Auth session 做强校验。
  if (isAdminRoute && hasKnownNonAdminRole(request)) {
    return NextResponse.redirect(
      buildRedirectUrl(request, withLocale(preferredLocale, Routes.Dashboard)),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
