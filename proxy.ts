import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

/**
 * Next.js 16 proxy — enforces Supabase auth when configured, and runs in open
 * local/guest mode when NEXT_PUBLIC_SUPABASE_URL / ANON_KEY are unset.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const step = request.nextUrl.searchParams.get("step");
  const wizardStep = step && /^[0-3]$/.test(step) ? "?step=" + step : "";

  // Old edit links pointed at the homepage. Send them through the same auth
  // guard as a direct visit to the matchmaker.
  if (pathname === "/" && wizardStep) {
    return NextResponse.redirect(new URL("/matchmaker" + wizardStep, request.url));
  }

  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const hasSupabaseEnv =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  // No-auth mode: let every page and API route run directly without /sign-in.
  if (!hasSupabaseEnv) {
    if (pathname === "/sign-in") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return response;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (pathname.startsWith("/api/") || pathname.startsWith("/briefings/") || pathname === "/report-theme.css" ||
    ["/", "/auth/callback", "/guide", "/where-to-go", "/data", "/care", "/education", "/resources", "/food-halls", "/champions", "/scene",
      "/search", "/my-boston", "/today", "/weekend", "/moving"].includes(pathname)) {
    return response;
  }

  if (pathname === "/sign-in") {
    if (user) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return response;
  }

  if (!user) {
    const signInUrl = new URL("/sign-in", request.url);
    signInUrl.searchParams.set("next", pathname === "/matchmaker" ? pathname + wizardStep : pathname);
    return NextResponse.redirect(signInUrl);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
