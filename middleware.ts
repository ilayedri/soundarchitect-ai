import { NextResponse, type NextRequest } from "next/server";

import { isSupabaseConfigured } from "@/lib/env";
import { createMiddlewareSupabaseClient } from "@/lib/supabase/middleware";

const protectedPrefixes = [
  "/dashboard",
  "/projects",
  "/new-project",
  "/customers",
  "/reports",
  "/settings",
  "/profile",
];

const authRoutes = ["/login", "/register", "/forgot-password"];

function isProtectedPath(pathname: string) {
  return protectedPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const protectedPath = isProtectedPath(pathname) || pathname === "/";
  const authPath = authRoutes.some((route) => pathname === route);

  if (!isSupabaseConfigured) {
    if (protectedPath) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("reason", "missing_env");
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  const { supabase, response } = createMiddlewareSupabaseClient(request);

  if (!supabase) {
    return response;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && protectedPath) {
    const loginUrl = new URL("/login", request.url);
    if (pathname !== "/") {
      loginUrl.searchParams.set("next", pathname);
    }
    return NextResponse.redirect(loginUrl);
  }

  if (user && authPath) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return response;
}

export const config = {
  matcher: [
    "/",
    "/dashboard/:path*",
    "/projects/:path*",
    "/new-project/:path*",
    "/customers/:path*",
    "/reports/:path*",
    "/settings/:path*",
    "/profile/:path*",
    "/login",
    "/register",
    "/forgot-password",
  ],
};
