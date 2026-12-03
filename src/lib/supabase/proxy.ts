import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Refreshes the Supabase session on every request and passes the updated
 * auth cookies to both the request (for Server Components) and the response (for the browser).
 */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          // Cache-control headers so a CDN never caches a response carrying someone's session.
          Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value));
        },
      },
    },
  );

  // Don't run any code between createServerClient and getClaims(), or users can be
  // randomly logged out. Use getClaims() (verifies the JWT), never getSession().
  const { data } = await supabase.auth.getClaims();
  const user = data?.claims;

  // TODO: route protection once /login exists, e.g.
  //   - no `user` and the path isn't public -> redirect to /login
  //   - path starts with /staff and the user's profile role isn't 'staff' -> redirect away
  // If you redirect, copy response.cookies onto the redirect response so the session isn't lost.
  void user;

  // Return `response` as is: it carries the refreshed auth cookies.
  return response;
}
